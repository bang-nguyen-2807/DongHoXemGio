import { useState, useRef } from "react";
import "./Clock.css";
function Clock() {
    const [time , setTime] = useState(new Date());
    const [displayTime , setDisplayTime] = useState(false);
    const intervalTime = useRef();
    function clickStart(){
        intervalTime.current = setInterval(()=> {
            setTime(new Date());
        } , 1000);
        setDisplayTime(true);
    }
  return (
    <>
      <div className="containerClock">
        <div className="boxContainerClock">
          <h1>{displayTime && "Thời Gian : "}{displayTime ? time.toLocaleTimeString() : "Click Vào Nút Để Xem Giờ Và Ngày"}</h1>
          <h1>{displayTime && "Ngày/Tháng/Năm : "}{displayTime && time.toLocaleDateString()}</h1>
          {!displayTime && <button onClick={clickStart}>Click Start</button>}
        </div>
      </div>
    </>
  );
}
export default Clock;
