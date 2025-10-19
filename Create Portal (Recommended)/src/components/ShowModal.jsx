import React from "react";
import { useEffect } from "react";
import ReactDOM from "react-dom";

// createPortal Takes two data component we want to render and the root node we want to inject this in

const ShowModal = ({ closeModel, children, handleCloseButton }) => {
  useEffect(() => {
    document.body.style.overflowY = "hidden";
    return () => {
      document.body.style.overflowY = "scroll";
    };
  }, []);

  return ReactDOM.createPortal(
    <>
      <div className="modal-wrapper" onClick={closeModel}></div>
      <div className="modal-container">
        {children}
        {handleCloseButton()}
      </div>
    </>,

    document.querySelector("#myPortalModalDiv")
  );
};

export default ShowModal;
