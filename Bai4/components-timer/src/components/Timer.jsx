import { useState, useEffect } from 'react';

function Timer() {
  const [timer, setTimer] = useState(10);

  useEffect(() => {
    if (timer === 0) {
      alert("Time's up");
      return;
    }

    const intervalId = setInterval(() => {
      setTimer((prevTimer) => prevTimer - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timer]);

  return (
    <div className="timer-card">
      <h1>Count down from {timer}</h1>
      <p className="timer-status">
        {timer > 0 ? 'Đang đếm ngược...' : "Time's up!"}
      </p>
      {timer === 0 && (
        <button
          type="button"
          className="timer-reset"
          onClick={() => setTimer(10)}
        >
          Đếm lại
        </button>
      )}
    </div>
  );
}

export default Timer;
