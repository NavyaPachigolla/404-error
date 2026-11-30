'use client';

import React, { useState, useEffect } from 'react';
import { sounds } from '@/lib/audio';

interface FinalLetterProps {
  onContinue: () => void;
}

export default function FinalLetter({ onContinue }: FinalLetterProps) {
  const [revealedParagraphs, setRevealedParagraphs] = useState<number>(0);
  const [skipped, setSkipped] = useState<boolean>(false);

  const paragraphs = [
    'To whoever found this room,',
    'I used to think every lost thing needed to be found.',
    'But some things disappear.\nSome paths lead nowhere.\nAnd sometimes getting lost is simply an unexpected part of finding your way.',
    'If you\'re reading this, the signal survived.',
    'You don\'t have to stay here.',
    'The door is open.',
    '— The Night Operator',
  ];

  // Paced reveal animation
  useEffect(() => {
    if (!skipped && revealedParagraphs < paragraphs.length) {
      const timer = setTimeout(() => {
        sounds.playClockTick(700 + revealedParagraphs * 80);
        setRevealedParagraphs((prev) => prev + 1);
      }, 750);
      return () => clearTimeout(timer);
    }
  }, [revealedParagraphs, skipped, paragraphs.length]);

  const handleSkip = () => {
    setSkipped(true);
    setRevealedParagraphs(paragraphs.length);
    sounds.playClockTick(1200);
  };

  const handleFinish = () => {
    sounds.playDoorOpen();
    onContinue();
  };

  return (
    <section
      aria-label="Scene 6: The Final Letter"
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
        overflow: 'hidden',
      }}
    >
      {/* Floating aged paper envelope & letter */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '560px',
          backgroundColor: '#F1E6D6',
          color: '#12090C',
          borderRadius: '4px',
          padding: 'clamp(24px, 5vw, 44px)',
          boxShadow:
            '0 15px 50px rgba(0, 0, 0, 0.8), 0 0 20px rgba(241, 230, 214, 0.15)',
          fontFamily: 'Georgia, serif',
          border: '1px solid #D5C7B2',
        }}
      >
        {/* Wax Seal Stamp indicator */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-20px',
            right: '32px',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: '#FF5C61',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.5), inset 0 0 8px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F1E6D6',
            fontSize: '11px',
            fontWeight: 'bold',
            fontFamily: 'monospace',
            letterSpacing: '1px',
          }}
        >
          404
        </div>

        {/* Letter Heading */}
        <div
          style={{
            borderBottom: '1px solid #C8BAA5',
            paddingBottom: '12px',
            marginBottom: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontFamily: 'monospace',
              letterSpacing: '2px',
              color: '#817780',
              textTransform: 'uppercase',
            }}
          >
            Archive File · Night Station
          </span>
          {!skipped && revealedParagraphs < paragraphs.length && (
            <button
              onClick={handleSkip}
              style={{
                background: 'none',
                border: 'none',
                color: '#817780',
                fontSize: '11px',
                fontFamily: 'monospace',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Skip reveal
            </button>
          )}
        </div>

        {/* Letter body */}
        <div style={{ minHeight: '260px' }}>
          {paragraphs.slice(0, skipped ? paragraphs.length : revealedParagraphs).map((p, idx) => {
            const isSignature = idx === paragraphs.length - 1;
            const isSalutation = idx === 0;

            return (
              <p
                key={idx}
                style={{
                  fontSize: isSalutation ? '16px' : isSignature ? '15px' : '14px',
                  lineHeight: 1.8,
                  marginBottom: isSignature ? '0' : '16px',
                  fontWeight: isSignature ? 'bold' : 'normal',
                  fontStyle: isSalutation ? 'italic' : 'normal',
                  whiteSpace: 'pre-line',
                  color: isSignature ? '#241117' : '#140A0D',
                  textAlign: isSignature ? 'right' : 'left',
                  animation: 'fadeIn 0.4s ease-in',
                }}
              >
                {p}
              </p>
            );
          })}
        </div>

        {/* Continue button */}
        {(skipped || revealedParagraphs >= paragraphs.length) && (
          <div
            style={{
              marginTop: '32px',
              borderTop: '1px solid #C8BAA5',
              paddingTop: '20px',
              textAlign: 'center',
            }}
          >
            <button
              onClick={handleFinish}
              style={{
                padding: '12px 28px',
                backgroundColor: '#241117',
                color: '#F1E6D6',
                border: '2px solid #241117',
                borderRadius: '4px',
                fontWeight: 'bold',
                letterSpacing: '2px',
                fontSize: '13px',
                cursor: 'pointer',
                textTransform: 'uppercase',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FF5C61';
                e.currentTarget.style.borderColor = '#FF5C61';
                e.currentTarget.style.color = '#12090C';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#241117';
                e.currentTarget.style.borderColor = '#241117';
                e.currentTarget.style.color = '#F1E6D6';
              }}
            >
              [ STEP THROUGH THE DOOR &rarr; ]
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
