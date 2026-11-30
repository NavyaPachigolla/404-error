'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { GhostGameEngine, GameState } from '@/lib/gameLogic';
import confetti from 'canvas-confetti';
import { sounds } from '@/lib/audio';

interface GhostGameProps {
  onVictory: () => void;
  onExitToRoom: () => void;
  onSkipGame: () => void;
}

export default function GhostGame({
  onVictory,
  onExitToRoom,
  onSkipGame,
}: GhostGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GhostGameEngine | null>(null);

  const [gameState, setGameState] = useState<GameState>('START');
  const [score, setScore] = useState<number>(0);
  const [souls, setSouls] = useState<number>(0);

  // Initialize game engine
  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new GhostGameEngine(canvasRef.current);
    engineRef.current = engine;

    engine.onStateChange = (newState) => {
      setGameState(newState);
      if (newState === 'VICTORY') {
        sounds.playSoulPickup(3);
        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#9DFF7A', '#F1E6D6', '#FF5C61'],
          });
        } catch {}
      }
    };

    engine.onSoulsChange = (count) => {
      setSouls(count);
    };

    engine.onScoreChange = (currentScore) => {
      setScore(currentScore);
    };

    const handleResize = () => {
      engine.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      engine.destroy();
    };
  }, []);

  // Jump trigger handler
  const handleJump = useCallback(() => {
    if (!engineRef.current) return;
    engineRef.current.jump();
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleJump();
      } else if (e.code === 'KeyP') {
        engineRef.current?.pause();
      } else if (e.key === 'Escape') {
        onExitToRoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump, onExitToRoom]);

  const handleStartOrRestart = () => {
    if (gameState === 'START' || gameState === 'GAMEOVER') {
      engineRef.current?.start();
    } else {
      handleJump();
    }
  };

  return (
    <section
      aria-label="Scene 4: Ghost Jump Mini Game"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: '#12090C',
        overflow: 'hidden',
      }}
    >
      {/* Top Game Bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '820px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
          padding: '0 4px',
          zIndex: 10,
        }}
      >
        <button
          onClick={onExitToRoom}
          style={{
            background: 'none',
            border: '1px solid #817780',
            color: '#817780',
            padding: '4px 10px',
            borderRadius: '4px',
            fontSize: '11px',
            fontFamily: 'monospace',
            cursor: 'pointer',
          }}
        >
          &larr; Back to Room
        </button>

        {/* Souls Indicator HUD */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(36, 17, 23, 0.85)',
            padding: '4px 14px',
            borderRadius: '16px',
            border: '1px solid #3A1B25',
          }}
        >
          <span style={{ fontSize: '12px', color: '#817780', fontFamily: 'monospace' }}>
            SIGNALS:
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: idx < souls ? '#9DFF7A' : '#2A141C',
                  border: `1px solid ${idx < souls ? '#9DFF7A' : '#817780'}`,
                  boxShadow: idx < souls ? '0 0 8px #9DFF7A' : 'none',
                  transition: 'all 0.3s',
                }}
              />
            ))}
          </div>
          <span style={{ fontSize: '12px', color: '#9DFF7A', fontFamily: 'monospace' }}>
            {souls}/3
          </span>
        </div>

        {/* Score Counter */}
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: '13px',
            color: '#F1E6D6',
            letterSpacing: '1px',
          }}
        >
          DIST: <span style={{ color: '#FF5C61', fontWeight: 'bold' }}>{score}m</span>
        </div>
      </div>

      {/* Canvas Viewport Frame */}
      <div
        onClick={handleStartOrRestart}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '820px',
          aspectRatio: '16 / 9',
          minHeight: '280px',
          maxHeight: '460px',
          borderRadius: '8px',
          overflow: 'hidden',
          border: '2px solid #3A1B25',
          boxShadow: '0 0 30px rgba(0,0,0,0.8), 0 0 16px rgba(157, 255, 122, 0.1)',
          cursor: 'pointer',
          touchAction: 'manipulation',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />

        {/* START OVERLAY */}
        {gameState === 'START' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(18, 9, 12, 0.85)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              textAlign: 'center',
              backdropFilter: 'blur(3px)',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.4rem, 4vw, 2.2rem)',
                color: '#9DFF7A',
                letterSpacing: '3px',
                marginBottom: '8px',
                textTransform: 'uppercase',
                textShadow: '0 0 16px rgba(157, 255, 122, 0.4)',
              }}
            >
              GHOST JUMP
            </h2>
            <p
              style={{
                color: '#FF5C61',
                fontSize: '12px',
                letterSpacing: '2px',
                marginBottom: '20px',
                textTransform: 'uppercase',
              }}
            >
              ESCAPE THE SHADOWS
            </p>

            <div
              style={{
                maxWidth: '420px',
                color: '#F1E6D6',
                fontSize: '13px',
                lineHeight: 1.6,
                marginBottom: '24px',
              }}
            >
              <p style={{ marginBottom: '8px' }}>
                Guide the tiny ghost across the forgotten path.
              </p>
              <p style={{ color: '#817780' }}>
                Avoid tombstones, thorny branches, and shadows. Collect{' '}
                <strong style={{ color: '#9DFF7A' }}>3 glowing souls</strong> to unlock the exit door!
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                engineRef.current?.start();
              }}
              style={{
                padding: '12px 28px',
                backgroundColor: '#9DFF7A',
                color: '#12090C',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                fontSize: '14px',
                letterSpacing: '2px',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(157, 255, 122, 0.4)',
              }}
            >
              [ START RUN ]
            </button>
            <p style={{ marginTop: '12px', fontSize: '11px', color: '#817780' }}>
              Tap anywhere or press Space / &uarr; to jump
            </p>
          </div>
        )}

        {/* GAMEOVER OVERLAY */}
        {gameState === 'GAMEOVER' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(36, 17, 23, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              textAlign: 'center',
              backdropFilter: 'blur(4px)',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.4rem, 4vw, 2.2rem)',
                color: '#FF5C61',
                letterSpacing: '3px',
                marginBottom: '8px',
                textShadow: '0 0 16px rgba(255, 92, 97, 0.5)',
              }}
            >
              LOST IN THE SHADOWS
            </h2>
            <p style={{ color: '#F1E6D6', fontSize: '13px', marginBottom: '20px' }}>
              The darkness caught the ghost. Signals recovered: {souls}/3
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  engineRef.current?.restart();
                }}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#FF5C61',
                  color: '#12090C',
                  border: 'none',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  letterSpacing: '1.5px',
                  cursor: 'pointer',
                }}
              >
                &larr; TRY AGAIN
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSkipGame();
                }}
                style={{
                  padding: '12px 20px',
                  backgroundColor: 'transparent',
                  color: '#817780',
                  border: '1px solid #817780',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Skip Game &rarr;
              </button>
            </div>
          </div>
        )}

        {/* VICTORY OVERLAY */}
        {gameState === 'VICTORY' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(18, 9, 12, 0.92)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              textAlign: 'center',
              backdropFilter: 'blur(5px)',
            }}
          >
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                backgroundColor: 'rgba(157, 255, 122, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #9DFF7A',
                marginBottom: '16px',
                boxShadow: '0 0 24px rgba(157, 255, 122, 0.4)',
              }}
            >
              <span style={{ fontSize: '28px' }}>🗝️</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(1.4rem, 4vw, 2.2rem)',
                color: '#9DFF7A',
                letterSpacing: '3px',
                marginBottom: '8px',
                textTransform: 'uppercase',
                textShadow: '0 0 16px rgba(157, 255, 122, 0.5)',
              }}
            >
              ALL SIGNALS RECOVERED
            </h2>
            <p style={{ color: '#F1E6D6', fontSize: '15px', marginBottom: '6px' }}>
              You found your way.
            </p>
            <p style={{ color: '#817780', fontSize: '13px', marginBottom: '24px' }}>
              The door is finally open.
            </p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onVictory();
              }}
              style={{
                padding: '14px 32px',
                backgroundColor: '#9DFF7A',
                color: '#12090C',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 'bold',
                fontSize: '14px',
                letterSpacing: '2px',
                cursor: 'pointer',
                boxShadow: '0 0 24px rgba(157, 255, 122, 0.6)',
              }}
            >
              [ OPEN THE DOOR ]
            </button>
          </div>
        )}
      </div>

      {/* Bottom Controls / Help info */}
      <div
        style={{
          width: '100%',
          maxWidth: '820px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '12px',
          fontSize: '12px',
          color: '#817780',
          fontFamily: 'monospace',
          flexWrap: 'wrap',
          gap: '8px',
        }}
      >
        <div>
          Controls: <span style={{ color: '#F1E6D6' }}>[SPACE]</span> or{' '}
          <span style={{ color: '#F1E6D6' }}>[TAP]</span> to Jump ·{' '}
          <span style={{ color: '#F1E6D6' }}>[P]</span> to Pause
        </div>
        <button
          onClick={onSkipGame}
          style={{
            background: 'none',
            border: 'none',
            color: '#817780',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontSize: '12px',
          }}
        >
          Skip Mini-Game
        </button>
      </div>
    </section>
  );
}
