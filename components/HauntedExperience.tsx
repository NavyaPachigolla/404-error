'use client';

import React, { useState } from 'react';
import AudioToggle from './AudioToggle';
import HauntedEntry from './HauntedEntry';
import HauntedRoom from './HauntedRoom';
import GhostGame from './GhostGame';
import FinalLetter from './FinalLetter';
import Final404 from './Final404';

export type ExperienceScene = 'ENTRY' | 'ROOM' | 'GAME' | 'LETTER' | 'FINAL_404';

export default function HauntedExperience() {
  const [currentScene, setCurrentScene] = useState<ExperienceScene>('ENTRY');
  const [hasKey, setHasKey] = useState<boolean>(false);

  const handleStartGame = () => setCurrentScene('GAME');
  const handleOpenLetter = () => setCurrentScene('LETTER');
  const handleVictory = () => setCurrentScene('LETTER');
  const handleExitToRoom = () => setCurrentScene('ROOM');
  const handleLetterDone = () => setCurrentScene('FINAL_404');
  const handleRestart = () => {
    setHasKey(false);
    setCurrentScene('ROOM');
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center">
      {/* Audio Controller */}
      <AudioToggle />

      {/* Dynamic Scene Switcher */}
      {currentScene === 'ENTRY' && (
        <HauntedEntry onEnter={() => setCurrentScene('ROOM')} />
      )}

      {currentScene === 'ROOM' && (
        <HauntedRoom
          onStartGame={handleStartGame}
          onOpenLetter={handleOpenLetter}
          hasKey={hasKey}
          onFindKey={() => setHasKey(true)}
        />
      )}

      {currentScene === 'GAME' && (
        <GhostGame
          onVictory={handleVictory}
          onExitToRoom={handleExitToRoom}
          onSkipGame={handleOpenLetter}
        />
      )}

      {currentScene === 'LETTER' && (
        <FinalLetter onContinue={handleLetterDone} />
      )}

      {currentScene === 'FINAL_404' && (
        <Final404 onRestartExperience={handleRestart} />
      )}
    </div>
  );
}
