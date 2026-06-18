import { useState } from "react";
import { ButtonBase, PrimaryButton } from "./ButtonBase";
import { Modal } from "./Modal";
import { Timer } from "./Timer";

export const TimerParent = () => {
  const [milliseconds, setMilliseconds] = useState<number>(1000);


  return (
    <section>
      <div className="container__center">
        <div className="container__center__header">
          <h4>TimeCounter: useRef</h4>
        </div>
        <div className="container__center__body">
          <Timer
          ></Timer>

        </div>

      </div>


    </section>

  );
}
