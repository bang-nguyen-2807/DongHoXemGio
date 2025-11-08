import { useState } from "react";
import Clock from "../DongHoXemGio/Clock";
import StopWatch from "../StopWatch/StopWatch";
import CountdownTimer from "../countdownTimer/countdownTimer";
import "./Header.css";
export default function Header() {
  const [clock, setClock] = useState(true);
  const [stopWatch, setStopWatch] = useState(false);
  const [countdownTimer, setCountdownTimer] = useState(false);
  function clickBtnClock() {
    setClock(true);
    setStopWatch(false);
    setCountdownTimer(false);
  }
  function clickBtnStopWatch() {
    setClock(false);
    setStopWatch(true);
    setCountdownTimer(false);
  }
  function clickBtnCountdownTimer() {
    setClock(false);
    setStopWatch(false);
    setCountdownTimer(true);
  }
  return (
    <>
      <div className="containerHeader">
        <div>
          <button onClick={clickBtnClock}>Đồng Hồ Xem Giờ Và Ngày</button>
        </div>
        <div>
          <button onClick={clickBtnStopWatch}>Đồng Hồ Đếm Giờ</button>
        </div>
        <div>
          <button onClick={clickBtnCountdownTimer}>Đồng Hồ Đếm Ngược</button>
        </div>
      </div>
      <div>
        {clock && <Clock />}
        {stopWatch && <StopWatch />}
        {countdownTimer && <CountdownTimer />}
      </div>
    </>
  );
}
