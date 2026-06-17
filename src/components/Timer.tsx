import { useState, useEffect, useRef } from "react";
import { DangerButton, PrimaryButton, ButtonBase } from "./ButtonBase";
type TimerProps = {
  milliseconds: number;
}
export const Timer = () => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const intervalIdRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  function start():void{
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime;
    console.log(startTimeRef?.current);
  }
  function stop():void{
    setIsRunning(false);
  }
  function reset():void{
    setElapsedTime(0);
  }
  function formatTime() : string{
    let hours : number|string = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes : number|string  = Math.floor(elapsedTime / (1000 * 60) % 60);
    let seconds : number|string  = Math.floor(elapsedTime / (1000) % 60);
    let milliseconds: number|string = Math.floor((elapsedTime % 1000) / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}:${milliseconds}`;
  }

  useEffect(()=> {
    //use the unique id of the ref
    if(isRunning){
      intervalIdRef.current = setInterval(()=>{
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10)
    }
    //cleaner function
    return () => {
      clearInterval(intervalIdRef.current);
    }

  }, [isRunning])

  return (
    <>
      <h4 style={{ textAlign: "center"}}>Timer: <strong>
        { formatTime() }
      </strong></h4>
      <div>
        <PrimaryButton label="Start"
          onClick={start}
        ></PrimaryButton>
        <ButtonBase label="Stop" className="warning" children={null}
          onClick={stop}
        ></ButtonBase>
        <DangerButton label="Reset"
          onClick={reset}
        ></DangerButton>
      </div>
    </>
  );
}
