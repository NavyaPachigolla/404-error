'use client';

import React from 'react';
import Link from 'next/link';
import { sounds } from '@/lib/audio';

interface HauntedEntryProps {
  onEnter: () => void;
}

export default function HauntedEntry({ onEnter }: HauntedEntryProps) {
  const handleEnterClick = () => {
    sounds.playChime();
    onEnter();
  };

  return (
    <section
      aria-label="Scene 1: Signal Detected Entry"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '24px',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center',
        background: 'radial-gradient(circle at center, #241117 0%, #12090C 85%)',
      }}
    >
      {/* Floating dust motes effect */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${(i * 19) % 100}%`,
              left: `${(i * 31) % 100}%`,
              width: `${(i % 3) + 2}px`,
              height: `${(i % 3) + 2}px`,
              backgroundColor: '#F1E6D6',
              borderRadius: '50%',
              opacity: 0.15 + (i % 4) * 0.08,
              animation: `dustFloat ${6 + (i % 5)}s infinite ease-in-out ${(i * 0.7).toFixed(1)}s`,
            }}
          />
        ))}
      </div>

      {/* Signal Status Pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 16px',
          backgroundColor: 'rgba(18, 9, 12, 0.8)',
          border: '1px solid #817780',
          borderRadius: '20px',
          fontSize: '13px',
          letterSpacing: '2.5px',
          color: '#9DFF7A',
          marginBottom: '32px',
          boxShadow: '0 0 12px rgba(157, 255, 122, 0.15)',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            backgroundColor: '#FF5C61',
            borderRadius: '50%',
            animation: 'signalPulse 1.8s infinite',
          }}
          aria-hidden="true"
        />
        <span>SIGNAL LOST · 404</span>
      </div>

      {/* Retro Signal Receiver graphic */}
      <div
        aria-hidden="true"
        style={{
          marginBottom: '28px',
          width: '72px',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid rgba(157, 255, 122, 0.4)',
          borderRadius: '50%',
          backgroundColor: 'rgba(36, 17, 23, 0.6)',
          boxShadow: '0 0 20px rgba(157, 255, 122, 0.1)',
        }}
      >
        <svg
          width="42"
          height="42"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9DFF7A"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse-signal"
        >
          <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
          <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
          <circle cx="12" cy="12" r="2" fill="#9DFF7A" />
          <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
          <path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1" />
        </svg>
      </div>

      {/* Main Title */}
      <h1
        className="animate-flicker"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.8rem)',
          fontWeight: 700,
          letterSpacing: '4px',
          lineHeight: 1.15,
          color: '#F1E6D6',
          maxWidth: '820px',
          marginBottom: '24px',
          textShadow: '0 0 24px rgba(241, 230, 214, 0.35), 0 2px 4px #12090C',
          textTransform: 'uppercase',
        }}
      >
        The Room That Remembers
      </h1>

      {/* Atmospheric Prose */}
      <div
        style={{
          maxWidth: '560px',
          marginBottom: '38px',
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
          lineHeight: 1.7,
          color: '#817780',
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
        }}
      >
        <p style={{ marginBottom: '8px', color: '#F1E6D6' }}>
          &ldquo;Somewhere between the page you wanted<br />
          and the page you found...&rdquo;
        </p>
        <p style={{ color: '#FF5C61', letterSpacing: '1px' }}>
          Someone is still waiting.
        </p>
      </div>

      {/* Primary CTA Button */}
      <button
        onClick={handleEnterClick}
        style={{
          padding: '16px 36px',
          backgroundColor: '#241117',
          color: '#F1E6D6',
          border: '2px solid #FF5C61',
          borderRadius: '4px',
          fontSize: '1.1rem',
          fontWeight: 700,
          letterSpacing: '3px',
          cursor: 'pointer',
          textTransform: 'uppercase',
          boxShadow: '0 0 20px rgba(255, 92, 97, 0.35)',
          transition: 'all 0.25s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#FF5C61';
          e.currentTarget.style.color = '#12090C';
          e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 92, 97, 0.7)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#241117';
          e.currentTarget.style.color = '#F1E6D6';
          e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 92, 97, 0.35)';
        }}
      >
        [ ENTER THE ROOM ]
      </button>

      {/* Subtle skip link for non-playing visitors */}
      <div style={{ marginTop: '36px' }}>
        <Link
          href="/"
          style={{
            fontSize: '12px',
            color: '#817780',
            textDecoration: 'none',
            letterSpacing: '1.5px',
            borderBottom: '1px dashed #817780',
            paddingBottom: '2px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#F1E6D6';
            e.currentTarget.style.borderBottomColor = '#F1E6D6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#817780';
            e.currentTarget.style.borderBottomColor = '#817780';
          }}
        >
          &larr; Return directly to homepage
        </Link>
      </div>
    </section>
  );
}
