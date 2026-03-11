import './App.css';

function App(){
  return (
    <div className="app">
      <h1>Cadastro de Usuários</h1>

      <form>
        <input type="text" placeholder="Digite seu nome" />
        <input type="email" placeholder="Digite seu email" />
        <input type="number" placeholder="Digite sua idade" />
        <button type="submit">Cadastrar</button>  
      </form>
      <div className="user-list">
        <p>Lista de Usuários cadastrados:</p>
      </div>
    </div>
  )
}
export default App;