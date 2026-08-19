import { useState } from "react";
import gitLogo from "../assets/github.png";
import Input from "../components/Input";
import Button from "../components/Button";
import ItemRepo from "../components/ItemRepo";
import { Container } from "./styles";
import { api } from "../services/api";

function App() {
  const [currentRepo, setcurrentRepo] = useState("");
  const [repos, setRepos] = useState([]);

  const handleSearchRepo = async () => {
    try {
      const { data } = await api.get(`repos/${currentRepo}`);

      if (data.id) {
        const isExist = repos.find((repo) => repo.id === data.id);

        if (isExist) {
          alert("Repositório já adicionado.");
          return;
        }

        setRepos((prev) => [...prev, data]);
        setcurrentRepo("");
      }
    } catch (error) {
      alert("Repositório não encontrado.");
    }
  };

  const handleRemoveRepo = (id) => {
    const filteredRepos = repos.filter((repo) => repo.id !== id);
    setRepos(filteredRepos);
  };

  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="GitHub logo" />
      <Input
        value={currentRepo}
        onChange={(e) => setcurrentRepo(e.target.value)}
      />
      <Button onClick={handleSearchRepo} />
      {repos.map((repo) => (
        <ItemRepo handleRemoveRepo={handleRemoveRepo} repo={repo} />
      ))}
    </Container>
  );
}

export default App;
