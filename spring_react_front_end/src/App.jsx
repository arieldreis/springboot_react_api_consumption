import { useEffect, useState } from "react";
import "./App.css";
const App = () => {
  const [dados, setDados] = useState([]);
  useEffect(() => {
    const url = "http://localhost:8080/api/produtos";
    const requisicaoApi = (urlApi) => {
      fetch(urlApi)
        .then((response) => response.json())
        .then((users) => {
          const datasArray = Array.isArray(users) ? users : Object.values(users); // Object.values() Transfer an object into an array.
          setDados(datasArray);

          datasArray.forEach((dataArray) => {
            console.log(`${dataArray.nome} = ${dataArray.preco}`);
          });
        })
        .catch((error) => {
          console.error("Erro na busca de dados da api: " + error);
        });
    };

    requisicaoApi(url);
  }, []);
  return (
    <>
      <header className="header">
        <h1>Spring Boot with React</h1>
        <nav className="menu">
          <ul className="nav-links">
            <li>
              <a href="#sobre">Sobre</a>
            </li>
            <li>
              <a href="#serviços">Serviços</a>
            </li>
            <li>
              <a href="#contato">Contato</a>
            </li>
          </ul>
        </nav>
      </header>
      <main className="main">
        <table className="table">
          <thead>
            <th>Nome</th>
            <th>Produto</th>
          </thead>
          <tbody>
            {dados.map((data) => (
              <tr key={data.id}>
                <td>{data.nome}</td>
                <td>{data.preco}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
      <footer className="footer">
        <p>&copy;2026 Todos os direitos reservados por Ariel Marinho</p>
      </footer>
    </>
  );
};

export default App;