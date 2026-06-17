import { useState } from "react";
import { ButtonBase } from "./ButtonBase";

export const Counter = () => {
  const [value, setValue] = useState<number>(0);
  const Increase  = ():void => { setValue(value+1); }
  const Decrease  = ():void => { value <= 0 ?  setValue(0) :  setValue(value-1)}
  const Reset = ():void => { setValue(0)}

  return (
    <div className="container__center">
      <div className="container__center__header">
        <h4>Counter: useState</h4>
      </div>
      <div className="container__center__body">
        <p>Value: <span>{ value }</span></p>
        <div>
          <ButtonBase
            label={"Incrementar"} className={"info"} children={null} onClick={Increase}
          ></ButtonBase>
          <ButtonBase
            label={"Reset"} className={"warning"} children={null} onClick={Reset}
          ></ButtonBase>
          <ButtonBase
            label={"Decrementar"} className={"info"} children={null} onClick={Decrease}
          ></ButtonBase>
        </div>

      </div>
    </div>
  );
}
