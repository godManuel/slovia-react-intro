function Card({ title, description, image, onRemoveItem }) {
  return (
    <div className="card">
      <img src={image} />
      <div className="card-body">
        <h2>{title}</h2>
        <p>{description}</p>
        <button onClick={onRemoveItem} className="btn btn-danger">
          Remove
        </button>
      </div>
    </div>
  );
}

export default Card;
