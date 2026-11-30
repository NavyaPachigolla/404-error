import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        backgroundColor: '#12090C',
        background: 'radial-gradient(circle at center, #241117 0%, #12090C 90%)',
        textAlign: 'center',
      }}
    >
      {/* Station Header */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '6px 18px',
          backgroundColor: 'rgba(36, 17, 23, 0.8)',
          border: '1px solid #9DFF7A',
          borderRadius: '20px',
          fontSize: '12px',
          letterSpacing: '2.5px',
          color: '#9DFF7A',
          marginBottom: '28px',
        }}
      >
        <span
          style={{
            width: '8px',
            height: '8px',
            backgroundColor: '#9DFF7A',
            borderRadius: '50%',
            boxShadow: '0 0 8px #9DFF7A',
          }}
        />
        <span>TRANSMISSION ACTIVE · HTTP 200 OK</span>
      </div>

      <h1
        style={{
          fontSize: 'clamp(2.2rem, 6vw, 4rem)',
          fontWeight: 800,
          letterSpacing: '4px',
          color: '#F1E6D6',
          marginBottom: '16px',
          textTransform: 'uppercase',
          maxWidth: '800px',
          lineHeight: 1.2,
        }}
      >
        The Night Station
      </h1>

      <p
        style={{
          maxWidth: '540px',
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
          lineHeight: 1.7,
          color: '#817780',
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
          marginBottom: '36px',
        }}
      >
        Welcome to the central archive. Every broadcast here is intact.
        <br />
        To discover what happens when a frequency disappears, seek a missing page.
      </p>

      {/* Test Section for Hackathon Judges & Visitors */}
      <div
        style={{
          width: '100%',
          maxWidth: '560px',
          backgroundColor: '#1A0C12',
          border: '1px solid #3A1B25',
          borderRadius: '8px',
          padding: '24px',
          marginBottom: '32px',
          textAlign: 'left',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderBottom: '1px solid #2B141D',
            paddingBottom: '10px',
            marginBottom: '16px',
          }}
        >
          <span style={{ fontSize: '14px' }}>📡</span>
          <span
            style={{
              fontSize: '12px',
              fontFamily: 'monospace',
              letterSpacing: '1.5px',
              color: '#FF5C61',
              fontWeight: 'bold',
            }}
          >
            HACKATHON VERIFICATION · TEST 404 ROUTES
          </span>
        </div>

        <p
          style={{
            fontSize: '13px',
            color: '#817780',
            lineHeight: 1.6,
            marginBottom: '16px',
          }}
        >
          Click any of these nonexistent URLs to test the real HTTP 404 response status and enter{' '}
          <strong style={{ color: '#F1E6D6' }}>The Room That Remembers</strong>:
        </p>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            { path: '/this-route-does-not-exist', label: '/this-route-does-not-exist (Standard 404)' },
            { path: '/signals/lost-frequency', label: '/signals/lost-frequency (Nested route 404)' },
            { path: '/the-abandoned-room', label: '/the-abandoned-room (Story route 404)' },
          ].map((item, idx) => (
            <li key={idx}>
              <Link
                href={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  backgroundColor: '#241117',
                  border: '1px solid #4C2230',
                  borderRadius: '4px',
                  color: '#9DFF7A',
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
              >
                <span>{item.label}</span>
                <span style={{ color: '#FF5C61' }}>&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p
        style={{
          fontSize: '11px',
          color: '#817780',
          fontFamily: 'monospace',
          letterSpacing: '1px',
        }}
      >
        &ldquo;Even lost pages leave something behind.&rdquo;
      </p>
    </div>
  );
}
