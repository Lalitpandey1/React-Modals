import React from "react";
import { useEffect } from "react";

const ShowModal = ({ closeModel }) => {
  useEffect(() => {
    document.body.style.overflowY = "hidden";
    return () => {
      document.body.style.overflowY = "scroll";
    };
  }, []);
  return (
    <>
      <div className="testing">
        <div className="modal-wrapper"></div>
        <div className="modal-container">
          <h2>Stay Tuned</h2>
          <br />
          <br />
          <p>
            lorem23Sit reprehenderit anim dolor duis. Anim ut adipisicing sunt
            sunt incididunt commodo pariatur. Adipisicing culpa aute proident
            quis
          </p>
          <br />
          <button
            className="model-btn"
            onClick={() => {
              closeModel();
            }}
          >
            Accept it
          </button>
          <br />
        </div>
      </div>
    </>
  );
};

export default ShowModal;
