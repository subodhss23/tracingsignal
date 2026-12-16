import { useEffect } from 'react';

/**
 * Updates every [data-ca-time] element once per second with the current
 * California time, matching the original site's clock.
 */
export function useCaliforniaClock() {
  useEffect(() => {
    const update = () => {
      let time: string;
      try {
        time = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'America/Los_Angeles',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        time = new Date().toLocaleTimeString('en-GB', { hour12: false });
      }

      document.querySelectorAll<HTMLElement>('[data-ca-time]').forEach((el) => {
        el.textContent = time;
      });
    };

    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);
}
