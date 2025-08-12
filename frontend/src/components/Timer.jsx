import { useState, useEffect, useRef } from 'react';

function Timer() {
  const [inputMinutes, setInputMinutes] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [timeUp, setTimeUp] = useState(false);

  const alarmRef = useRef(null); // Ref for audio

  useEffect(() => {
    let interval;
    if (running && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (running && secondsLeft === 0) {
      setRunning(false);
      setTimeUp(true);
      if (alarmRef.current) {
        alarmRef.current.play();
      }
    }
    return () => clearInterval(interval);
  }, [running, secondsLeft]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setSecondsLeft(inputMinutes * 60);
    setRunning(true);
    setTimeUp(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft(0);
    setTimeUp(false);
    if (alarmRef.current) {
      alarmRef.current.pause();
      alarmRef.current.currentTime = 0;
    }
  };

  return (
    <div className={`timer ${timeUp ? 'time-up' : ''}`}>
      <div>
        <label>
          Set minutes:
          <input
            type="number"
            value={inputMinutes}
            onChange={(e) => setInputMinutes(Number(e.target.value))}
            disabled={running}
          />
        </label>
      </div>

      <p>Time Left: {formatTime(secondsLeft)}</p>

      <button onClick={startTimer} disabled={running}>
        Start
      </button>
      <button onClick={resetTimer}>
        Reset
      </button>

      {timeUp && <p className="time-up-message">⏰ Time's up!</p>}

      {/* Alarm audio element */}
      <audio ref={alarmRef} src="/alarm.mp3" preload="auto" />
    </div>
  );
}

export default Timer;