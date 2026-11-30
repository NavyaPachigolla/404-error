'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { sounds } from '@/lib/audio';

interface HauntedRoomProps {
  onStartGame: () => void;
  onOpenLetter: () => void;
  hasKey: boolean;
  onFindKey: () => void;
}

export default function HauntedRoom({
  onStartGame,
  onOpenLetter,
  hasKey,
  onFindKey,
}: HauntedRoomProps) {
  // Modal states
  const [activeModal, setActiveModal] = useState<
    'radio' | 'drawer' | 'clock' | 'note' | 'door_locked' | null
  >(null);

  // Radio transmission typing state
  const [radioTextIndex, setRadioTextIndex] = useState(0);
  const [radioSkipped, setRadioSkipped] = useState(false);

  // Clock easter egg clicks
  const [clockClicks, setClockClicks] = useState(0);
  const [clockSecretUnlocked, setClockSecretUnlocked] = useState(false);

  // Ghost dialogue reaction
  const [ghostBubble, setGhostBubble] = useState<string>(
    "I'm lost too... help me cross the shadows!"
  );

  const radioLines = [
    '...static...',
    "If you're hearing this, another page has disappeared.",
    "Don't panic. Most people get lost here.",
    'Check the drawer. I left you something.',
  ];

  // Typewriter effect for radio
  useEffect(() => {
    if (activeModal === 'radio' && !radioSkipped) {
      if (radioTextIndex < radioLines.length) {
        sounds.playBeep(600 + radioTextIndex * 80, 0.08);
        const timer = setTimeout(() => {
          setRadioTextIndex((prev) => prev + 1);
        }, 1100);
        return () => clearTimeout(timer);
      }
    }
  }, [activeModal, radioTextIndex, radioSkipped]);

  // Keyboard accessibility: Escape closes any open modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Radio click handler
  const handleRadioClick = () => {
    sounds.playStatic(0.4);
    setRadioTextIndex(0);
    setRadioSkipped(false);
    setActiveModal('radio');
  };

  // Drawer click handler
  const handleDrawerClick = () => {
    sounds.playDrawer();
    if (!hasKey) {
      onFindKey();
    }
    setActiveModal('drawer');
  };

  // Clock click handler (4-click secret)
  const handleClockClick = () => {
    const nextClicks = clockClicks + 1;
    setClockClicks(nextClicks);
    sounds.playClockTick(800 + nextClicks * 150);

    if (nextClicks >= 4) {
      setClockSecretUnlocked(true);
      sounds.playSoulPickup(3);
      setActiveModal('clock');
    } else {
      setActiveModal('clock');
    }
  };

  // Door click handler
  const handleDoorClick = () => {
    if (hasKey) {
      sounds.playDoorOpen();
      onOpenLetter();
    } else {
      sounds.playClockTick(400);
      setActiveModal('door_locked');
    }
  };

  // Ghost interaction
  const handleGhostClick = () => {
    sounds.playJump();
    const dialogues = [
      "I've been floating in this 404 for so long...",
      "The Night Operator left a path through the runner game!",
      "Collect 3 signal souls and the exit door will open!",
      "Or find the hidden key in the desk drawer...",
    ];
    setGhostBubble(dialogues[Math.floor(Math.random() * dialogues.length)]);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 16px',
        backgroundColor: '#12090C',
        overflow: 'hidden',
      }}
    >
      {/* Room Header bar */}
      <header
        style={{
          width: '100%',
          maxWidth: '1000px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          zIndex: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#9DFF7A',
              boxShadow: '0 0 8px #9DFF7A',
            }}
          />
          <span
            style={{
              fontSize: '13px',
              letterSpacing: '2px',
              color: '#F1E6D6',
              textTransform: 'uppercase',
            }}
          >
            Scene 2 · The Haunted Room
          </span>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {hasKey && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                backgroundColor: 'rgba(36, 17, 23, 0.9)',
                border: '1px solid #9DFF7A',
                borderRadius: '4px',
                fontSize: '12px',
                color: '#9DFF7A',
              }}
            >
              <span>🔑</span>
              <span>BRASS KEY ACQUIRED</span>
            </div>
          )}

          <button
            onClick={onOpenLetter}
            style={{
              background: 'transparent',
              border: '1px solid #817780',
              borderRadius: '4px',
              color: '#817780',
              padding: '6px 12px',
              fontSize: '12px',
              fontFamily: 'monospace',
              cursor: 'pointer',
              letterSpacing: '1px',
              transition: 'all 0.2s',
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
            Skip to Exit &rarr;
          </button>
        </div>
      </header>

      {/* Main Haunted Room Illustration Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1000px',
          aspectRatio: '16 / 10',
          minHeight: '420px',
          maxHeight: '680px',
          margin: '12px 0',
          borderRadius: '8px',
          overflow: 'hidden',
          backgroundColor: '#180B10',
          border: '1px solid #321921',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8), inset 0 0 80px rgba(18, 9, 12, 0.9)',
        }}
      >
        {/* SVG Atmospheric Room Art */}
        <svg
          viewBox="0 0 1000 625"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          style={{ display: 'block' }}
        >
          <defs>
            {/* Candle light radial gradient */}
            <radialGradient id="candleLight" cx="620" cy="380" r="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F1E6D6" stopOpacity="0.4" />
              <stop offset="40%" stopColor="#FF5C61" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#12090C" stopOpacity="0" />
            </radialGradient>

            {/* Ghost glow */}
            <radialGradient id="ghostLight" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9DFF7A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#9DFF7A" stopOpacity="0" />
            </radialGradient>

            {/* Wallpaper damask pattern */}
            <pattern id="hauntedWall" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0 L40 20 L20 40 L0 20 Z" fill="none" stroke="#241117" strokeWidth="1" />
              <circle cx="20" cy="20" r="2" fill="#241117" />
            </pattern>
          </defs>

          {/* Wall Background */}
          <rect width="1000" height="625" fill="#14090D" />
          <rect width="1000" height="460" fill="url(#hauntedWall)" opacity="0.6" />

          {/* Wooden Floor boards */}
          <polygon points="0,460 1000,460 1000,625 0,625" fill="#241117" />
          {/* Floor Planks */}
          <line x1="0" y1="495" x2="1000" y2="495" stroke="#12090C" strokeWidth="2" />
          <line x1="0" y1="535" x2="1000" y2="535" stroke="#12090C" strokeWidth="2" />
          <line x1="0" y1="580" x2="1000" y2="580" stroke="#12090C" strokeWidth="2" />
          <line x1="160" y1="460" x2="110" y2="625" stroke="#180B10" strokeWidth="1.5" />
          <line x1="390" y1="460" x2="350" y2="625" stroke="#180B10" strokeWidth="1.5" />
          <line x1="680" y1="460" x2="690" y2="625" stroke="#180B10" strokeWidth="1.5" />
          <line x1="880" y1="460" x2="920" y2="625" stroke="#180B10" strokeWidth="1.5" />

          {/* Candle Light Glow overlay */}
          <circle cx="620" cy="380" r="280" fill="url(#candleLight)" />

          {/* 6. LOCKED EXIT DOOR (Left side) */}
          <g
            id="exitDoor"
            tabIndex={0}
            role="button"
            aria-label="Locked Exit Door. Click to inspect or open."
            onClick={handleDoorClick}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleDoorClick()}
            style={{ cursor: 'pointer' }}
          >
            {/* Door Frame */}
            <path
              d="M 80 470 L 80 180 Q 155 120 230 180 L 230 470 Z"
              fill="#180B10"
              stroke="#381B24"
              strokeWidth="6"
            />
            {/* Inner Door */}
            <path
              d="M 90 468 L 90 188 Q 155 136 220 188 L 220 468 Z"
              fill="#2E161F"
              stroke="#12090C"
              strokeWidth="2"
            />
            {/* Iron Hinges */}
            <rect x="85" y="210" width="22" height="10" fill="#817780" />
            <rect x="85" y="420" width="22" height="10" fill="#817780" />
            {/* Iron Door Handle */}
            <circle cx="204" cy="330" r="8" fill="#817780" />
            <rect x="202" y="330" width="4" height="24" fill="#817780" />
            {/* Keyhole / Lock Status Sign */}
            <rect
              x="115"
              y="260"
              width="80"
              height="28"
              fill="#12090C"
              stroke={hasKey ? '#9DFF7A' : '#FF5C61'}
              strokeWidth="1.5"
              rx="4"
            />
            <text
              x="155"
              y="278"
              fill={hasKey ? '#9DFF7A' : '#FF5C61'}
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
              textAnchor="middle"
            >
              {hasKey ? 'UNLOCKED' : 'LOCKED'}
            </text>
          </g>

          {/* 4. WALL CLOCK (Top Center-Right) */}
          <g
            id="wallClock"
            tabIndex={0}
            role="button"
            aria-label={`Wall Clock. Clicked ${clockClicks} times. Click to inspect.`}
            onClick={handleClockClick}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClockClick()}
            style={{ cursor: 'pointer' }}
          >
            {/* Clock Wooden Housing */}
            <rect x="420" y="80" width="80" height="140" rx="6" fill="#241117" stroke="#3D1D27" strokeWidth="3" />
            {/* Glass Face */}
            <circle cx="460" cy="130" r="30" fill="#F1E6D6" stroke="#12090C" strokeWidth="2" />
            {/* Clock Hands stuck at 4:04 */}
            <line x1="460" y1="130" x2="475" y2="142" stroke="#12090C" strokeWidth="3" strokeLinecap="round" />
            <line x1="460" y1="130" x2="460" y2="108" stroke="#FF5C61" strokeWidth="2" strokeLinecap="round" />
            <circle cx="460" cy="130" r="3" fill="#12090C" />
            {/* Pendulum Window */}
            <rect x="445" y="170" width="30" height="40" fill="#12090C" rx="2" />
            <line x1="460" y1="170" x2="460" y2="198" stroke="#817780" strokeWidth="1.5" />
            <circle cx="460" cy="198" r="6" fill="#817780" />
          </g>

          {/* 2. DUSTY WOODEN DESK (Right side) */}
          <g id="woodenDesk">
            {/* Desk Surface */}
            <polygon points="490,400 920,400 950,450 460,450" fill="#3A1C25" stroke="#12090C" strokeWidth="2" />
            {/* Desk Front Panel */}
            <polygon points="460,450 950,450 940,560 470,560" fill="#28131A" stroke="#12090C" strokeWidth="2" />
            {/* Left Desk Legs */}
            <rect x="475" y="560" width="16" height="50" fill="#1C0D12" />
            {/* Right Desk Legs */}
            <rect x="915" y="560" width="16" height="50" fill="#1C0D12" />

            {/* 3. DESK DRAWER (Center of desk front) */}
            <g
              id="deskDrawer"
              tabIndex={0}
              role="button"
              aria-label="Desk Drawer. Click to inspect."
              onClick={handleDrawerClick}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleDrawerClick()}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x="560"
                y="468"
                width="290"
                height="65"
                fill="#321620"
                stroke={hasKey ? '#9DFF7A' : '#4C2432'}
                strokeWidth="2"
                rx="3"
              />
              {/* Drawer Handle */}
              <rect x="675" y="492" width="60" height="12" rx="4" fill="#817780" stroke="#12090C" strokeWidth="1" />
              {/* Drawer Keyhole */}
              <circle cx="705" cy="515" r="3" fill="#12090C" />
              {hasKey && (
                <text x="705" y="482" fill="#9DFF7A" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  DRAWER OPENED
                </text>
              )}
            </g>
          </g>

          {/* 1. VINTAGE RADIO (Placed on left side of desk) */}
          <g
            id="vintageRadio"
            tabIndex={0}
            role="button"
            aria-label="Old Radio. Click to listen to transmission."
            onClick={handleRadioClick}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleRadioClick()}
            style={{ cursor: 'pointer' }}
          >
            {/* Antenna */}
            <line x1="535" y1="365" x2="510" y2="295" stroke="#817780" strokeWidth="2" />
            <circle cx="510" cy="295" r="3" fill="#FF5C61" />
            {/* Radio Wooden Cabinet */}
            <rect x="525" y="345" width="100" height="65" rx="5" fill="#42202B" stroke="#1A0B10" strokeWidth="2" />
            {/* Speaker Grille */}
            <rect x="535" y="355" width="45" height="45" fill="#1F0E14" rx="3" />
            <line x1="540" y1="365" x2="575" y2="365" stroke="#817780" strokeWidth="1.5" />
            <line x1="540" y1="375" x2="575" y2="375" stroke="#817780" strokeWidth="1.5" />
            <line x1="540" y1="385" x2="575" y2="385" stroke="#817780" strokeWidth="1.5" />
            {/* Tuning Dial / Frequency Display */}
            <rect x="588" y="355" width="30" height="16" fill="#12090C" stroke="#9DFF7A" strokeWidth="1" />
            <text x="603" y="367" fill="#9DFF7A" fontSize="8" fontFamily="monospace" textAnchor="middle">
              404
            </text>
            {/* Knobs */}
            <circle cx="595" cy="385" r="5" fill="#817780" />
            <circle cx="610" cy="385" r="5" fill="#817780" />
          </g>

          {/* 5. CANDLE (Placed on desk) */}
          <g id="candle" style={{ cursor: 'pointer' }} onClick={() => sounds.playClockTick(1100)}>
            {/* Candlestick holder */}
            <path d="M 645 425 L 665 425 L 660 415 L 650 415 Z" fill="#817780" />
            {/* Wax Body */}
            <rect x="652" y="385" width="6" height="30" fill="#F1E6D6" rx="1" />
            {/* Wick */}
            <line x1="655" y1="385" x2="655" y2="380" stroke="#12090C" strokeWidth="1.5" />
            {/* Flickering Flame */}
            <path
              d="M 655 370 Q 660 376 655 382 Q 650 376 655 370 Z"
              fill="#FF5C61"
              className="animate-pulse-signal"
            />
            <path
              d="M 655 373 Q 658 377 655 381 Q 652 377 655 373 Z"
              fill="#F1E6D6"
            />
          </g>

          {/* 8. HANDWRITTEN NOTE (On Desk) */}
          <g
            id="deskNote"
            tabIndex={0}
            role="button"
            aria-label="Handwritten Note. Click to read."
            onClick={() => {
              sounds.playDrawer();
              setActiveModal('note');
            }}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveModal('note')}
            style={{ cursor: 'pointer' }}
          >
            <polygon points="760,420 815,415 825,438 770,442" fill="#F1E6D6" stroke="#817780" strokeWidth="0.8" />
            <line x1="768" y1="424" x2="808" y2="420" stroke="#12090C" strokeWidth="1" />
            <line x1="770" y1="429" x2="812" y2="425" stroke="#12090C" strokeWidth="1" />
            <line x1="772" y1="434" x2="798" y2="431" stroke="#FF5C61" strokeWidth="1" />
          </g>

          {/* 7. SMALL GHOST CHARACTER (Floating in room) */}
          <g
            id="ghostFriend"
            tabIndex={0}
            role="button"
            aria-label="Tiny Trapped Ghost. Click to interact."
            onClick={handleGhostClick}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleGhostClick()}
            style={{ cursor: 'pointer' }}
            transform="translate(320, 280)"
            className="animate-float"
          >
            {/* Glow Aura */}
            <circle cx="40" cy="40" r="45" fill="url(#ghostLight)" />

            {/* Ghost Silhouette */}
            <path
              d="M 25 45 C 25 22 55 22 55 45 C 55 58 48 55 45 62 C 42 55 38 62 35 55 C 32 62 25 58 25 45 Z"
              fill="#F1E6D6"
              stroke="#9DFF7A"
              strokeWidth="1.5"
            />
            {/* Cute Eyes */}
            <ellipse cx="35" cy="38" rx="2.5" ry="3.5" fill="#12090C" />
            <ellipse cx="46" cy="38" rx="2.5" ry="3.5" fill="#12090C" />
            <circle cx="36" cy="37" r="1" fill="#FFFFFF" />
            <circle cx="47" cy="37" r="1" fill="#FFFFFF" />
            {/* Blush cheeks */}
            <circle cx="31" cy="42" r="2" fill="rgba(255, 92, 97, 0.5)" />
            <circle cx="50" cy="42" r="2" fill="rgba(255, 92, 97, 0.5)" />

            {/* Speech bubble */}
            <rect x="65" y="10" width="180" height="42" rx="5" fill="#12090C" stroke="#9DFF7A" strokeWidth="1" />
            <polygon points="65,26 55,24 65,34" fill="#12090C" />
            <text x="75" y="27" fill="#9DFF7A" fontSize="9" fontFamily="monospace" fontWeight="bold">
              LOST GHOST
            </text>
            <text x="75" y="42" fill="#F1E6D6" fontSize="8" fontFamily="monospace">
              Click to talk or help me!
            </text>
          </g>
        </svg>

        {/* Floating guidance caption below the scene */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(18, 9, 12, 0.85)',
            padding: '6px 16px',
            borderRadius: '20px',
            border: '1px solid #817780',
            fontSize: '11px',
            color: '#F1E6D6',
            letterSpacing: '1px',
            pointerEvents: 'none',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          🔍 Explore objects: Radio · Desk Drawer · Wall Clock · Note · Ghost · Exit Door
        </div>
      </div>

      {/* Action / Launch Mini-Game Control bar */}
      <div
        style={{
          width: '100%',
          maxWidth: '1000px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          margin: '8px 0',
        }}
      >
        <button
          onClick={onStartGame}
          style={{
            padding: '14px 32px',
            backgroundColor: '#241117',
            color: '#9DFF7A',
            border: '2px solid #9DFF7A',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: 700,
            letterSpacing: '2px',
            cursor: 'pointer',
            textTransform: 'uppercase',
            boxShadow: '0 0 16px rgba(157, 255, 122, 0.25)',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#9DFF7A';
            e.currentTarget.style.color = '#12090C';
            e.currentTarget.style.boxShadow = '0 0 24px rgba(157, 255, 122, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#241117';
            e.currentTarget.style.color = '#9DFF7A';
            e.currentTarget.style.boxShadow = '0 0 16px rgba(157, 255, 122, 0.25)';
          }}
        >
          🎮 [ PLAY MINI-GAME: GHOST JUMP ]
        </button>
      </div>

      {/* --- MODAL 1: RADIO TRANSMISSION --- */}
      {activeModal === 'radio' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="radioModalTitle"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 9, 12, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 200,
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#1E0E14',
              border: '2px solid #9DFF7A',
              borderRadius: '6px',
              padding: '24px',
              maxWidth: '480px',
              width: '100%',
              boxShadow: '0 0 30px rgba(157, 255, 122, 0.2)',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #3A1B25',
                paddingBottom: '10px',
                marginBottom: '16px',
              }}
            >
              <h2
                id="radioModalTitle"
                style={{
                  fontSize: '14px',
                  letterSpacing: '2px',
                  color: '#9DFF7A',
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#FF5C61',
                    animation: 'signalPulse 1.2s infinite',
                  }}
                />
                RADIO TRANSMISSION · 404.0 MHz
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                aria-label="Close transmission"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#817780',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
              >
                &times;
              </button>
            </div>

            {/* Transmission text sequence */}
            <div
              style={{
                minHeight: '140px',
                fontFamily: 'monospace',
                fontSize: '14px',
                lineHeight: 1.8,
                color: '#F1E6D6',
              }}
            >
              {(radioSkipped ? radioLines : radioLines.slice(0, radioTextIndex + 1)).map(
                (line, idx) => (
                  <p
                    key={idx}
                    style={{
                      marginBottom: '10px',
                      color: idx === 0 ? '#817780' : idx === 3 ? '#9DFF7A' : '#F1E6D6',
                      fontStyle: idx === 0 ? 'italic' : 'normal',
                    }}
                  >
                    {line}
                  </p>
                )
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '18px',
                borderTop: '1px solid #3A1B25',
                paddingTop: '12px',
              }}
            >
              {!radioSkipped && radioTextIndex < radioLines.length - 1 && (
                <button
                  onClick={() => {
                    setRadioSkipped(true);
                    sounds.playClockTick(1000);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#817780',
                    fontSize: '12px',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Skip text
                </button>
              )}
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  marginLeft: 'auto',
                  padding: '6px 16px',
                  backgroundColor: '#241117',
                  border: '1px solid #9DFF7A',
                  color: '#9DFF7A',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 2: DRAWER CLUE & KEY --- */}
      {activeModal === 'drawer' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawerModalTitle"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 9, 12, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 200,
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#1E0E14',
              border: '2px solid #F1E6D6',
              borderRadius: '6px',
              padding: '24px',
              maxWidth: '480px',
              width: '100%',
              boxShadow: '0 0 30px rgba(241, 230, 214, 0.2)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid #3A1B25',
                paddingBottom: '10px',
                marginBottom: '16px',
              }}
            >
              <h2
                id="drawerModalTitle"
                style={{
                  fontSize: '14px',
                  letterSpacing: '2px',
                  color: '#F1E6D6',
                  margin: 0,
                }}
              >
                DESK DRAWER OPENED
              </h2>
              <button
                onClick={() => setActiveModal(null)}
                aria-label="Close drawer clue"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#817780',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
              >
                &times;
              </button>
            </div>

            {/* Glowing Key item banner */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                backgroundColor: 'rgba(36, 17, 23, 0.9)',
                border: '1px solid #9DFF7A',
                borderRadius: '4px',
                padding: '12px',
                marginBottom: '16px',
                boxShadow: '0 0 16px rgba(157, 255, 122, 0.2)',
              }}
            >
              <span style={{ fontSize: '28px' }} role="img" aria-label="Glowing Key">
                🗝️
              </span>
              <div>
                <p style={{ color: '#9DFF7A', fontWeight: 'bold', fontSize: '13px' }}>
                  BRASS DOOR KEY FOUND!
                </p>
                <p style={{ color: '#817780', fontSize: '11px' }}>
                  Added to your inventory. You can now unlock the exit door anytime.
                </p>
              </div>
            </div>

            {/* Clue Note */}
            <div
              style={{
                backgroundColor: '#F1E6D6',
                color: '#12090C',
                padding: '16px',
                borderRadius: '4px',
                fontFamily: 'Georgia, serif',
                fontSize: '14px',
                lineHeight: 1.7,
                boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)',
              }}
            >
              <p style={{ fontStyle: 'italic', marginBottom: '12px' }}>
                &ldquo;For whoever finds this room...
              </p>
              <p style={{ marginBottom: '12px' }}>
                I kept a light on because I know what it feels like to search for something and find nothing.
              </p>
              <p style={{ fontWeight: 'bold', color: '#241117' }}>
                Take the key. The door is still there.&rdquo;
              </p>
            </div>

            <div style={{ marginTop: '16px', textAlign: 'right' }}>
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  padding: '8px 20px',
                  backgroundColor: '#9DFF7A',
                  color: '#12090C',
                  border: 'none',
                  borderRadius: '3px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                }}
              >
                Pocket Key (Esc)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 3: CLOCK SECRET --- */}
      {activeModal === 'clock' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="clockModalTitle"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 9, 12, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 200,
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#1E0E14',
              border: `2px solid ${clockSecretUnlocked ? '#9DFF7A' : '#817780'}`,
              borderRadius: '6px',
              padding: '24px',
              maxWidth: '440px',
              width: '100%',
              boxShadow: clockSecretUnlocked
                ? '0 0 30px rgba(157, 255, 122, 0.3)'
                : '0 0 20px rgba(0,0,0,0.6)',
            }}
          >
            <h2
              id="clockModalTitle"
              style={{
                fontSize: '14px',
                letterSpacing: '2px',
                color: clockSecretUnlocked ? '#9DFF7A' : '#F1E6D6',
                marginBottom: '14px',
              }}
            >
              {clockSecretUnlocked ? '★ SECRET DISCOVERED ★' : 'ANTIQUE WALL CLOCK'}
            </h2>

            {clockSecretUnlocked ? (
              <div style={{ fontFamily: 'Georgia, serif', lineHeight: 1.8 }}>
                <p style={{ color: '#9DFF7A', fontSize: '16px', fontWeight: 'bold', marginBottom: '8px' }}>
                  &ldquo;You found what others ignored.&rdquo;
                </p>
                <p style={{ color: '#F1E6D6', fontSize: '14px', fontStyle: 'italic' }}>
                  &ldquo;The way home was never hidden. You just had to notice.&rdquo;
                </p>
                <p
                  style={{
                    fontSize: '11px',
                    color: '#817780',
                    marginTop: '14px',
                    fontFamily: 'monospace',
                  }}
                >
                  (Clock Secret Unlocked · 4/4 clicks)
                </p>
              </div>
            ) : (
              <div>
                <p style={{ color: '#817780', fontSize: '13px', lineHeight: 1.6, marginBottom: '8px' }}>
                  The brass hands are perpetually stopped at 4:04. A faint ticking sound echoes faintly from inside the wood.
                </p>
                <p style={{ color: '#FF5C61', fontSize: '11px', fontFamily: 'monospace' }}>
                  Investigated: {clockClicks} / 4 times
                </p>
              </div>
            )}

            <div style={{ marginTop: '16px', textAlign: 'right' }}>
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  padding: '6px 16px',
                  backgroundColor: '#241117',
                  border: '1px solid #817780',
                  color: '#F1E6D6',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 4: HANDWRITTEN NOTE --- */}
      {activeModal === 'note' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="noteModalTitle"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 9, 12, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 200,
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#F1E6D6',
              color: '#12090C',
              borderRadius: '4px',
              padding: '28px',
              maxWidth: '440px',
              width: '100%',
              boxShadow: '0 0 30px rgba(0,0,0,0.8)',
              fontFamily: 'Georgia, serif',
            }}
          >
            <h2
              id="noteModalTitle"
              style={{
                fontSize: '15px',
                letterSpacing: '1px',
                color: '#241117',
                borderBottom: '1px solid #817780',
                paddingBottom: '8px',
                marginBottom: '16px',
              }}
            >
              Faded Note on the Desk
            </h2>
            <p style={{ fontStyle: 'italic', lineHeight: 1.8, fontSize: '14px', marginBottom: '14px' }}>
              &ldquo;Night shift log — 404 Room:
            </p>
            <p style={{ lineHeight: 1.8, fontSize: '14px', marginBottom: '14px' }}>
              Signals keep breaking at the boundary. The small ghost outside is searching for its lost path.
              If you play the runner game, collect 3 signal fragments to align the frequency.
            </p>
            <p style={{ lineHeight: 1.8, fontSize: '14px', fontWeight: 'bold' }}>
              Or check the drawer if the shadows get too dark.&rdquo;
            </p>
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              <button
                onClick={() => setActiveModal(null)}
                style={{
                  padding: '6px 16px',
                  backgroundColor: '#241117',
                  color: '#F1E6D6',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Put Note Down (Esc)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 5: DOOR LOCKED WARNING --- */}
      {activeModal === 'door_locked' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doorLockedTitle"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(18, 9, 12, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 200,
            backdropFilter: 'blur(4px)',
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#1E0E14',
              border: '2px solid #FF5C61',
              borderRadius: '6px',
              padding: '24px',
              maxWidth: '440px',
              width: '100%',
              boxShadow: '0 0 30px rgba(255, 92, 97, 0.25)',
              textAlign: 'center',
            }}
          >
            <h2
              id="doorLockedTitle"
              style={{
                fontSize: '16px',
                letterSpacing: '2px',
                color: '#FF5C61',
                marginBottom: '12px',
              }}
            >
              LOCKED · SIGNALS REQUIRED
            </h2>
            <p style={{ color: '#817780', fontSize: '13px', lineHeight: 1.6, marginBottom: '20px' }}>
              The heavy iron exit door remains sealed. To unlock it, either collect 3 souls in the runner mini-game, or find the brass key hidden inside the room drawer.
            </p>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                onClick={() => {
                  setActiveModal(null);
                  onStartGame();
                }}
                style={{
                  padding: '10px 18px',
                  backgroundColor: '#241117',
                  border: '1px solid #9DFF7A',
                  color: '#9DFF7A',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 'bold',
                }}
              >
                🎮 Play Ghost Jump
              </button>
              <button
                onClick={() => {
                  setActiveModal(null);
                  onOpenLetter();
                }}
                style={{
                  padding: '10px 18px',
                  backgroundColor: '#12090C',
                  border: '1px solid #817780',
                  color: '#817780',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                Skip Lock &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
