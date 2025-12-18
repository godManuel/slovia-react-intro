function Card({ title, description, image, onPurchase }) {
  return (
    <div className="card">
      <img src={image} />
      <div className="card-body">
        <h2>{title}</h2>
        <p>{description}</p>
        <button onClick={onPurchase} className="btn btn-success">
          Buy
        </button>
      </div>
    </div>
  );
}

export default Card;
