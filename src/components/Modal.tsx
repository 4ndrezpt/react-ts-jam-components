import { PrimaryButton, OutlinedButton, DangerButton, RoundedButton } from "./ButtonBase";
import "../styles/Modal.css";

type ModalProps = {
  children : React.ReactNode | null;
  title: string;
  className: string;
  ctaOutlined: string;
  content: string;
  onConfirm: () => void | null;
  onCancel: () => void | null;
}

export const Modal = ({
  children, title,
  className,
  ctaOutlined,
  ctaPrimary,
  onConfirm,
  content,
  onCancel
}): ModalProps =>{
  const Modal = {
    children : children,
    title : title,
    className : className,
    ctaOutlined: ctaOutlined,
    ctaPrimary: ctaPrimary,
    content: content,
    onCancel : null,
    onConfirm : onConfirm
  }
    return (
    <div>
      <div className={`Modal__container`}>
        <div className={`Modal__header ${Modal.className}`}>
          <h4>{ Modal.title }</h4>
          <RoundedButton onClick={onCancel} label="&times;">Close</RoundedButton>
        </div>
        <div className="Modal__body">
          { Modal?.children}
          { Modal?.content}
        </div>
        <div className="Modal__footer">
          <OutlinedButton
          label={ Modal.ctaOutlined}
          onClick={ onCancel } />
          { className == "danger" ? <DangerButton className="button-danger"
            label={Modal.ctaPrimary}
          onClick={ Modal.onConfirm }
          ></DangerButton> :
          <PrimaryButton
            className="button-danger"
            label={Modal.ctaPrimary}
            onClick={ Modal.onConfirm}
          ></PrimaryButton>
          }

        </div>
      </div>
    </div>
  );
}
export const ErrorModal = (
  {
  children,
  title,
  className = "",
  content,
  onCancel})=>{
  return (
    <div>
      <div className={`Modal__container`}>
        <div className={`Modal__header ${className}`}>
          <h4>{ title }</h4>
          <RoundedButton onClick={onCancel} label="X">Close</RoundedButton>
        </div>
        <div className="Modal__body">
          Error: {content}
        </div>
        <div className="Modal__footer">
          <DangerButton className={className}
            >Close</DangerButton>
        </div>
      </div>
    </div>
  );
}
