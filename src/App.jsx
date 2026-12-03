import "./App.css";

function App() {
  const onClickEvent = () => {
    console.log("called")
  }
  return <Button type="button" onClick={onClickEvent}>
    <p>Click here</p>
  </Button>;
}

export default App;
