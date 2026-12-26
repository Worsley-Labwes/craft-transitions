import { demos } from "./demos";

export default function App() {
  return (
    <main>
      <h1>Craft transitions</h1>
      <p>{demos.length} of 20 built</p>
      <ol>
        {demos.map(({ name, Demo }, i) => (
          <li key={name}>
            <div className="stage"><Demo /></div>
            <h2>{i + 1}. {name}</h2>
          </li>
        ))}
      </ol>
    </main>
  );
}