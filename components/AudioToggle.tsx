'use client';

import React, { useState, useEffect } from 'react';
import { sounds } from '@/lib/audio';

export default function AudioToggle() {
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    setMuted(sounds.getMuted());
  }, []);

  const handleToggle = () => {
    const isNowMuted = sounds.toggleMute();
    setMuted(isNowMuted);
  };

  return (
    <div style={{ position: 'fixed', top: '16px', right: '16px', zIndex: 100 }}>
      <button
        onClick={handleToggle}
        aria-label={muted ? 'Unmute atmospheric audio' : 'Mute atmospheric audio'}
        title={muted ? 'Turn audio on' : 'Turn audio off'}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 14px',
          backgroundColor: 'rgba(36, 17, 23, 0.85)',
          border: `1px solid ${muted ? '#817780' : '#9DFF7A'}`,
          borderRadius: '4px',
          color: muted ? '#817780' : '#9DFF7A',
          cursor: 'pointer',
          fontFamily: 'monospace',
          fontSize: '12px',
          letterSpacing: '1px',
          transition: 'all 0.2s ease',
          backdropFilter: 'blur(4px)',
          boxShadow: muted ? 'none' : '0 0 10px rgba(157, 255, 122, 0.25)',
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {muted ? (
            <>
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </>
          ) : (
            <>
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </>
          )}
        </svg>
        <span>{muted ? 'AUDIO: OFF' : 'AUDIO: ON'}</span>
      </button>
    </div>
  );
}
