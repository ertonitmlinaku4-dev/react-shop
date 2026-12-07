import "./App.css";
import Input from "./components/Input";
import Button from "./components/Button";

function App() {
  const onClickEvent = () => {
    console.log("called");
  };
  const onChangeInput = () => {
    console.log("called");
  };
  return (
    <>
      <Button type="button" onClick={onClickEvent}>
        <p>Click here</p>
      </Button>
      <Input
        type="text"
        value="name"
        placeholder="name"
        id="1"
        onChange={onChangeInput}
      />
    </>
  );
}

export default App;
