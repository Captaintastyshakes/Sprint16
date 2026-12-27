import close from "../assets/Union (1).svg";

export default function SubmittedModal({ openOtherModal, closeModal }) {
  return (
    <>
      <div className="submittedModal__main modal__box">
        <button
          className="modalWithForm__button modalWithForm__button_type_close"
          type="button"
          onClick={closeModal}
        >
          <img
            className="modalWithForm__close-icon"
            src={close}
            alt="close icon"
          />
        </button>
        <div className="submittedModal__text-wrapper">
          <p className="submittedModal__title">
            Registration successfully completed!
          </p>
          <button
            className="modalWithForm__button modalWithForm__button_type_switch-forms submittedModal__submit-button"
            type="button"
            onClick={openOtherModal}
          >
            Sign in
          </button>
        </div>
      </div>
    </>
  );
}
