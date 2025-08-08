
// The updated FlapMore React component will now include:
// - Obstacle variety (moving obstacles, varied gaps)
// - Power-ups (shrink, shield)
// - Character skins
// - Day/Night cycle based on score
// - Bonus rounds
// - Leaderboard
// - Sound effects and background music
// - Smooth animations and enhanced UI

import React, {useState} from 'react';
import FlapMore from './components/FlapMore';
import LevelEditor from './components/LevelEditor';
import Leaderboard from './components/Leaderboard';

export default function App(){
  const [showEditor, setShowEditor] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  return (
    <div className='app-wrap'>
      <header className='app-header'>
        <h1>FlapMore</h1>
        <div>
          <button onClick={()=>setShowEditor(s=>!s)} className='btn'>⚙️ Editor</button>
          <button onClick={()=>setShowLeaderboard(s=>!s)} className='btn'>🏆 Leaderboard</button>
        </div>
      </header>
      <main>
        <FlapMore 
          openEditor={()=>setShowEditor(true)} 
          enableObstacleVariety
          enablePowerUps
          enableCharacterSkins
          enableDayNightCycle
          enableBonusRounds
          enableSounds
          enableSmoothAnimations
        />
        {showEditor && <LevelEditor onClose={()=>setShowEditor(false)} />}
        {showLeaderboard && <Leaderboard onClose={()=>setShowLeaderboard(false)} />}
      </main>
      <footer className='app-footer'>Made with ❤️ — FlapMore</footer>
    </div>
  )
}
