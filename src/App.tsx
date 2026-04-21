import Greeting from "./Greeting";
import Counter from "./Counter";

export default function App() {
  const logClick = () => console.log("Click")

  return (
    <div>
      <h1>TypeScript + React 연습</h1>
      <Greeting name="Alice" age={25} />
      <Greeting name="Bob"  onClick={logClick}/>
      <br />
      <Counter />
    </div>
  );
}