function Card({ title, description, image }) {
  return (
    <>
      <h1>{title}</h1>
      <p>{description}</p>
      <img src={image} />
    </>
  );
}

export default Card;
