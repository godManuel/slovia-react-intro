const Alert = ({ children, onClose }) => {
  return (
    <div class="alert alert-warning alert-dismissible fade show" role="alert">
      <h4>{children}</h4>
      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        data-bs-dismiss="alert"
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alert;
