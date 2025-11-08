import { useRef, useState } from "react";
import "./CountdownTimer.css";

export default function CountdownTimer() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const [countTime, setCountTime] = useState(0);
  const countRef = useRef(null);

  function startCountTime() {
    const totalMs = hours * 3600000 + minutes * 60000 + seconds * 1000;

    setCountTime(totalMs);

    if (countRef.current) clearInterval(countRef.current);
    countRef.current = setInterval(() => {
      setCountTime((prev) => {
        if (prev <= 0) {
          clearInterval(countRef.current);
          return 0;
        }
        return prev - 1000;
      });
    }, 1000);
  }
  function formatTime() {
    const hours = Math.floor(countTime / 3600000);
    const minutes = Math.floor((countTime % 3600000) / 60000);
    const seconds = Math.floor((countTime % 60000) / 1000);
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(seconds).padStart(2, "0")}`;
  }
  return (
    <>
      <div className="containerCountdownTimer">
        <div className="boxContainerCountdownTimer">
          <h2>{formatTime()}</h2>
          <div className="inputTime">
            <div>
              <label>Hours</label>
              <input
                type="number"
                min={0}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
              />
            </div>
            <div>
              <label>Minutes</label>
              <input
                type="number"
                min={0}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
              />
            </div>
            <div>
              <label>Seconds</label>
              <input
                type="number"
                min={0}
                value={seconds}
                onChange={(e) => setSeconds(Number(e.target.value))}
              />
            </div>
          </div>
          <button onClick={startCountTime}>Start</button>
        </div>
      </div>
    </>
  );
}
