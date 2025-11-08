import { useState, useRef } from "react";
import "./StopWatch.css";
export default function StopWatch() {
  const timeRef = useRef();
  const [timeStopWatch, setTimeStopWatch] = useState(0);
  function clickStart() {
    if (timeRef.current) return; // tránh tạo nhiều interval mỗi lần clịck
    timeRef.current = setInterval(() => {
      setTimeStopWatch((prev) => prev + 10);
    }, 10);
  }
  function clickReset() {
    clearInterval(timeRef.current);
    // sau khi clear thì interval của clear vẫn chạy sẽ k cho bắt đầu lại
    timeRef.current = null; // nên phải đặt giá trị thành null (là dừng thgian lại)
    setTimeStopWatch(0);
  }
  function clickPause() {
    clearInterval(timeRef.current);
    timeRef.current = null;
  }
  function formatTime() {
    const hours = Math.floor(timeStopWatch / 3600000);
    const minutes = Math.floor(timeStopWatch / 60000);
    const second = Math.floor((timeStopWatch % 60000) / 1000);
    const ms = Math.floor((timeStopWatch % 1000) / 10);
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0"
    )}:${String(second).padStart(2, "0")}:${String(ms).padStart(2, "0")}`;
  }

  return (
    <>
      <div className="containerStopWatch">
        <div className="boxContainerStopWatch">
          <h1>Stop Watch</h1>
          <h1>{formatTime()}</h1>
          <div>
            <button onClick={clickStart}>Start</button>
            <button onClick={clickPause}>Pause</button>
            <button onClick={clickReset}>Reset</button>
          </div>
        </div>
      </div>
    </>
  );
}
