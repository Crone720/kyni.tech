import { useCallback, useEffect, useRef, useState } from 'react';
import { STATIC_PROFILE } from '../config/profile';
import {
  buildActivityFromLanyard,
  buildProfileFromLanyard,
  fetchLanyardSnapshot,
  LANYARD_WS_URL,
  type LanyardPayload,
} from '../services/lanyard';
import type { ActivityResponse, ProfileData } from '../types/bio';

export type ConnectionState = 'connecting' | 'connected' | 'reconnecting' | 'offline';

interface UseLanyardResult {
  profile: ProfileData;
  activity: ActivityResponse | null;
  connectionState: ConnectionState;
}

export function useActivityStream(): UseLanyardResult {
  const [profile, setProfile] = useState<ProfileData>(() => buildProfileFromLanyard(null));
  const [activity, setActivity] = useState<ActivityResponse | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>('connecting');

  const wsRef = useRef<WebSocket | null>(null);
  const heartbeatRef = useRef<number | null>(null);
  const reconnectRef = useRef<number | null>(null);
  const backoffRef = useRef<number>(1500);
  const mountedRef = useRef<boolean>(true);

  const applyPayload = useCallback(async (payload: LanyardPayload) => {
    const nextProfile = buildProfileFromLanyard(payload);
    const nextActivity = await buildActivityFromLanyard(payload);
    if (!mountedRef.current) return;
    setProfile(nextProfile);
    setActivity(nextActivity);
  }, []);

  const fetchFallback = useCallback(async () => {
    try {
      const snap = await fetchLanyardSnapshot();
      if (snap) {
        await applyPayload(snap);
      }
    } catch {
    }
  }, [applyPayload]);

  useEffect(() => {
    mountedRef.current = true;
    let cancelled = false;

    void fetchFallback();

    const clearTimers = () => {
      if (heartbeatRef.current !== null) {
        window.clearInterval(heartbeatRef.current);
        heartbeatRef.current = null;
      }
      if (reconnectRef.current !== null) {
        window.clearTimeout(reconnectRef.current);
        reconnectRef.current = null;
      }
    };

    const connect = () => {
      if (cancelled) return;
      clearTimers();
      setConnectionState((prev) => (prev === 'offline' ? 'connecting' : 'reconnecting'));

      try {
        const ws = new WebSocket(LANYARD_WS_URL);
        wsRef.current = ws;

        ws.onmessage = (event) => {
          if (cancelled) return;
          try {
            const msg = JSON.parse(String(event.data)) as {
              op?: number;
              t?: string;
              d?: LanyardPayload & { heartbeat_interval?: number };
            };

            if (msg.op === 1) {
              const interval = msg.d?.heartbeat_interval ?? 30000;
              ws.send(
                JSON.stringify({
                  op: 2,
                  d: { subscribe_to_id: STATIC_PROFILE.discordUserId },
                }),
              );
              setConnectionState('connected');
              backoffRef.current = 1500;

              if (heartbeatRef.current !== null) window.clearInterval(heartbeatRef.current);
              heartbeatRef.current = window.setInterval(() => {
                if (ws.readyState === WebSocket.OPEN) {
                  ws.send(JSON.stringify({ op: 3 }));
                }
              }, interval);
              return;
            }

            if (msg.op === 0 && (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE') && msg.d) {
              void applyPayload(msg.d);
            }
          } catch {
          }
        };

        ws.onerror = () => {
          ws.close();
        };

        ws.onclose = () => {
          clearTimers();
          if (cancelled) return;
          setConnectionState('reconnecting');
          void fetchFallback();
          const delay = backoffRef.current;
          backoffRef.current = Math.min(20000, Math.round(backoffRef.current * 1.6));
          reconnectRef.current = window.setTimeout(connect, delay);
        };
      } catch {
        setConnectionState('reconnecting');
        void fetchFallback();
        reconnectRef.current = window.setTimeout(connect, backoffRef.current);
      }
    };

    connect();

    return () => {
      cancelled = true;
      mountedRef.current = false;
      clearTimers();
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [applyPayload, fetchFallback]);

  return { profile, activity, connectionState };
}
