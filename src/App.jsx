import Header from "./Header";
import Card from "./Card";
import reactLogo from "./assets/react.svg";
import Badge from "./Badge";
import Counter from "./Counter";

function App() {
  return (
    <>
      <Header />
      <Card
        title="New Blog Story"
        description="This is a new blog story from 1986"
        image={reactLogo}
      />
      <Badge>
        This is a new components that allows for you to pass children props.
      </Badge>

      <Counter />
    </>
  );
}

export default App;
