'use client';

import React from 'react';
import Link from 'next/link';
import { sounds } from '@/lib/audio';

interface Final404Props {
  onRestartExperience: () => void;
}

export default function Final404({ onRestartExperience }: Final404Props) {
  return (
    <section
      aria-label="Scene 7: Final 404 Reveal"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        backgroundColor: '#12090C',
        background: 'radial-gradient(circle at center, #241117 0%, #12090C 85%)',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Friendly waving ghost graphic */}
      <div
        className="animate-float"
        style={{
          width: '84px',
          height: '84px',
          marginBottom: '24px',
          position: 'relative',
        }}
      >
        <svg
          viewBox="0 0 84 84"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ethereal Glow */}
          <circle cx="42" cy="42" r="38" fill="rgba(157, 255, 122, 0.15)" />
          {/* Ghost Body */}
          <path
            d="M 22 48 C 22 24 62 24 62 48 C 62 64 54 60 50 68 C 46 60 42 68 38 60 C 34 68 26 64 22 48 Z"
            fill="#F1E6D6"
            stroke="#9DFF7A"
            strokeWidth="2"
          />
          {/* Friendly Happy Eyes */}
          <path
            d="M 33 42 Q 37 38 41 42"
            stroke="#12090C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 47 42 Q 51 38 55 42"
            stroke="#12090C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Cheerful Blush */}
          <circle cx="31" cy="46" r="3" fill="rgba(255, 92, 97, 0.5)" />
          <circle cx="57" cy="46" r="3" fill="rgba(255, 92, 97, 0.5)" />
          {/* Little Waving Hand */}
          <path
            d="M 62 46 Q 72 38 70 32"
            stroke="#F1E6D6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 404 Status Header */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          backgroundColor: 'rgba(36, 17, 23, 0.7)',
          border: '1px solid #FF5C61',
          borderRadius: '20px',
          marginBottom: '20px',
          fontSize: '12px',
          letterSpacing: '2px',
          color: '#FF5C61',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#FF5C61',
          }}
        />
        <span>HTTP STATUS 404 · PAGE NOT FOUND</span>
      </div>

      <h1
        style={{
          fontSize: 'clamp(3rem, 8vw, 5.5rem)',
          fontWeight: 900,
          letterSpacing: '6px',
          lineHeight: 1,
          color: '#F1E6D6',
          marginBottom: '10px',
          textShadow: '0 0 24px rgba(241, 230, 214, 0.25)',
        }}
      >
        404
      </h1>

      <h2
        style={{
          fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
          letterSpacing: '4px',
          color: '#FF5C61',
          marginBottom: '24px',
          textTransform: 'uppercase',
        }}
      >
        PAGE LOST
      </h2>

      {/* Narrative Message */}
      <div
        style={{
          maxWidth: '520px',
          fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
          lineHeight: 1.8,
          color: '#817780',
          fontFamily: 'Georgia, serif',
          marginBottom: '38px',
        }}
      >
        <p style={{ marginBottom: '12px' }}>
          The page you requested couldn&apos;t be found.
        </p>
        <p style={{ marginBottom: '12px' }}>
          It may have moved, been deleted, or never existed.
        </p>
        <p style={{ color: '#9DFF7A', fontStyle: 'italic', fontSize: '1.2rem' }}>
          &ldquo;But you are not lost anymore.&rdquo;
        </p>
      </div>

      {/* CTA Buttons */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          maxWidth: '460px',
        }}
      >
        {/* RETURN HOME — Absolute link to '/' per hackathon criteria */}
        <Link
          href="/"
          onClick={() => sounds.playChime()}
          style={{
            width: '100%',
            padding: '16px 32px',
            backgroundColor: '#9DFF7A',
            color: '#12090C',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: 800,
            letterSpacing: '2px',
            textDecoration: 'none',
            textTransform: 'uppercase',
            textAlign: 'center',
            boxShadow: '0 0 25px rgba(157, 255, 122, 0.4)',
            transition: 'all 0.2s ease',
            display: 'inline-block',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F1E6D6';
            e.currentTarget.style.boxShadow = '0 0 35px rgba(241, 230, 214, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#9DFF7A';
            e.currentTarget.style.boxShadow = '0 0 25px rgba(157, 255, 122, 0.4)';
          }}
        >
          [ RETURN HOME ]
        </Link>

        {/* EXPLORE AGAIN */}
        <button
          onClick={() => {
            sounds.playChime();
            onRestartExperience();
          }}
          style={{
            width: '100%',
            padding: '14px 28px',
            backgroundColor: 'transparent',
            color: '#817780',
            border: '1px solid #817780',
            borderRadius: '4px',
            fontSize: '0.9rem',
            letterSpacing: '1.5px',
            cursor: 'pointer',
            textTransform: 'uppercase',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#F1E6D6';
            e.currentTarget.style.borderColor = '#F1E6D6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = '#817780';
            e.currentTarget.style.borderColor = '#817780';
          }}
        >
          &larr; EXPLORE THE ROOM AGAIN
        </button>
      </div>
    </section>
  );
}
