import { useState, useEffect, useRef } from "react";
import { modalStyles } from "../styles/modal-style";
import { typography } from "../styles/typografy";

export default function Modal({ isOpen, onClose, title, children }) {
  const [phase, setPhase] = useState("hidden"); // "hidden" | "entering" | "exiting"
  const timerRef = useRef(null);

  useEffect(() => {
    clearTimeout(timerRef.current);
    if (isOpen) {
      setPhase("entering");
    } else if (phase !== "hidden") {
      setPhase("exiting");
      timerRef.current = setTimeout(() => setPhase("hidden"), ANIM_DURATION);
    }
    return () => clearTimeout(timerRef.current);
  }, [isOpen]);

  if (phase === "hidden") return null;

  const animClass = phase === "entering" ? "entering" : "exiting";

  return (
    <>
      <style>{modalStyles}</style>

      {/* Backdrop */}
      <div
        className={`modal d-block backdrop-${animClass}`}
        style={{ background: "rgba(0,0,0,0.5)" }}
        onClick={onClose}
      >
        {/* Dialog */}
        <div
          className={`modal-dialog modal-dialog-centered dialog-${animClass}`}
          style={{width: "1200px"}}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-content"
          style={{background: "#080E1Aee"}}>

            <div className="modal-header">
              <h5 style={{...typography.subtitle, color:'white'}}>{title}</h5>
              <button className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">{children}</div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button className="btn btn-success" onClick={onClose}>
                Confirm
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}