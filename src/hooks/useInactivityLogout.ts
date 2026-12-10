import { useCallback, useEffect, useRef, useState } from 'react';
import { inactivityState } from '@/utils/access-rules';
import { inactivityMinutes, warningMinutes } from '@/services/api/config';
export function useInactivityLogout(enabled: boolean, logout: () => void) {
  const lastActivity = useRef(Date.now());
  const warned = useRef(false);
  const [warning, setWarning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const continueSession = useCallback(() => { lastActivity.current = Date.now(); warned.current = false; setWarning(false); }, []);
  useEffect(() => {
    if (!enabled) { setWarning(false); return; }
    continueSession();
    const activity = () => { if (!warned.current) lastActivity.current = Date.now(); };
    const check = () => {
      const state = inactivityState(lastActivity.current, Date.now(), inactivityMinutes, warningMinutes);
      if (state === 'expired') { warned.current = false; setWarning(false); logout(); }
      else if (state === 'warning') { warned.current = true; setWarning(true); setSecondsLeft(Math.max(0, Math.ceil((lastActivity.current + inactivityMinutes * 60000 - Date.now()) / 1000))); }
    };
    const events = ['pointermove', 'pointerdown', 'keydown', 'touchstart', 'scroll'];
    events.forEach(event => window.addEventListener(event, activity, { passive: true }));
    const timer = window.setInterval(check, 1000);
    window.addEventListener('focus', check); document.addEventListener('visibilitychange', check);
    return () => { window.clearInterval(timer); events.forEach(event => window.removeEventListener(event, activity)); window.removeEventListener('focus', check); document.removeEventListener('visibilitychange', check); };
  }, [enabled, logout, continueSession]);
  return { warning, secondsLeft, continueSession };
}
