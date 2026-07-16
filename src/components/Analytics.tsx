'use client';

import { useEffect } from 'react';
import * as Swetrix from 'swetrix';

const PROJECT_ID = 'S4A5tyYNbCb8';

export default function Analytics() {
  useEffect(() => {
    Swetrix.init(PROJECT_ID, { respectDNT: true });

    let active = true;
    let stopTracking: (() => void) | undefined;

    void Swetrix.trackViews().then((actions) => {
      if (active) {
        stopTracking = actions.stop;
      } else {
        actions.stop();
      }
    });

    return () => {
      active = false;
      stopTracking?.();
    };
  }, []);

  return null;
}
