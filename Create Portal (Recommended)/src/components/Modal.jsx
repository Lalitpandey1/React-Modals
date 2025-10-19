import React from "react";
import { useState } from "react";
import ShowModal from "./ShowModal";

const Modal = () => {
  const [showModal, setShowModal] = useState(false);
  const closeModel = () => setShowModal(false);

  const handleCloseButton = () => {
    return (
      <button className="model-btn" onClick={() => closeModel()}>
        Accept it
      </button>
    );
  };

  const mainModal = (
    <ShowModal closeModal={closeModel} handleCloseButton={handleCloseButton}>
      <h2>STAY TUNED</h2>
      <p>
        Subscribe to our newsletter and never miss our designs ,latest news.etc.
        Our newsletter is sent once a week, every Monday
      </p>
    </ShowModal>
  );

  return (
    <div>
      <button
        className="model-btn"
        onClick={() => {
          setShowModal(true);
        }}
      >
        Open Modal
      </button>
      {showModal && mainModal}
      <br />
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <br />
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <br />
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <br />
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <br />
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <br />
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
      <p style={{ fontSize: "2rem" }}>
        lorem24Irure ut magna tempor Lorem et duis. Occaecat sit magna ut est
        est in non quis veniam officia Lorem nulla quis adipisicing. Sint ex
        incididunt excepteur dolore adipisicing.
      </p>
    </div>
  );
};

export default Modal;
