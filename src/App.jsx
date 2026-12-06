import "./App.css";
import { Logo } from "./Logo";

const favouriteBooks = [
  { id: "id-1", name: "JS for beginners" },
  { id: "id-2", name: "React basics" },
  { id: "id-3", name: "React Router overview" },
  { id: "id-4", name: "Redux in depth" },
];

function App() {
  return (
    <article>
      <h1>Улюблені книги</h1>
      <ul>
        {favouriteBooks.map(({ id, name }) => (
          <li key={id}>{name}</li>
        ))}
      </ul>
    </article>
  );
}

export default App;
