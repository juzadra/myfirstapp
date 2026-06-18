import { useState } from "react";

function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState(0);
  const [user, setUser] = useState({});

  function handleRegister(e) {
    e.preventDefault();
    alert("Usuário registrado com sucesso")
    setUser({
      nome:nome,
      email:email,
      idade:idade
    });   
  }

  return (
    <div>
      <h1> Cadastrando Usuário</h1>

      <form onSubmit={handleRegister}>
        <label>Nome:</label>
        <br />
        <input
          placeholder="Digite seu nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />
        <br />

        <label>Email:</label>
        <br />
        <input
          placeholder="Digite seu email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <br />

        <label>Idade:</label>
        <br />
        <input
          placeholder="Digite sua idade"
          value={idade}
          onChange={(event) => setIdade(event.target.value)}
        />
        <br />
        <button type="submit">Registrar</button>
      </form>
      <br />
      <br />
      <div>
        <span>Bem-vindo: {user.nome}</span>
        <br />
        <span>Idade: {user.idade}</span>
        <br />
        <span>Email: {user.email}</span>
      </div>
    </div>
  );
}

export default App;
