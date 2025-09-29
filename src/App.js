import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src="https://tse4.mm.bing.net/th/id/OIP.y5USfLqnkGv9CM6kArLr6gAAAA?rs=1&pid=ImgDetMain&o=7&rm=3 className=" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="14 BILLION BUDGET HERE"
          target="_blank"
          rel="noopener noreferrer"
        >
          SARA MI LOVES
        </a>
      </header>
    </div>
  );
}

function Profile() {
  return (
    <img
      src="https://tse4.mm.bing.net/th/id/OIP.y5USfLqnkGv9CM6kArLr6gAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
      alt="Katherine Johnson"
    />
  );
}

export default function Gallery() {
  return (
    <section>
      <h1>MY LOVELY DAUGHTER</h1>
      <Profile />
      <Profile />
      <Profile />
      <Profile />
      <Profile />
      <Profile />
      <App />
    </section>
  );
}
