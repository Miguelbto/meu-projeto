import './App.css';
import HelloWord  from './components/HelloWord';

function App() {

  const name = "Matheus"

  const newName = name.toUpperCase()

  function sum(a, b) {
    return a + b
  }

  const url = "https://via.placeholder.com/150"

  return (
    <div className="App">
      <h1>Olá react</h1>
      <p>meu primeito App</p>
      <p>olá {newName}</p>
      <p>soma: sum(2,3)</p>
      <img src={url} alt='minha imagem' />
      <HelloWord/>
      
    </div>
  );
}

export default App;
