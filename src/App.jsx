import Card from "./Card";
import reactLogo from "./assets/react.svg";

function App() {
  let products = [
    {
      id: 1,
      title: "iPhone 12",
      description: "iphone 12 is a slim and sleek phone",
      image: reactLogo,
    },
    {
      id: 2,
      title: "iPhone 13",
      description: "iphone 13 is a slim and sleek phone",
      image: reactLogo,
    },
    {
      id: 3,
      title: "iPhone 14",
      description: "iphone 14 is a slim and sleek phone",
      image: reactLogo,
    },
    {
      id: 4,
      title: "iPhone 15",
      description: "d.d.sjkdskldkslksdkd",
    },
  ];

  products = [];

  return (
    <>
      <h1>Product Catalog</h1>
      <div class="row">
        {products.length === 0 && <p>No products available</p>}
        {products.map((product) => (
          <div class="col">
            <Card
              title={product.title}
              description={product.description}
              image={product.image}
              key={product.id}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
