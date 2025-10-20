import React, { useState } from "react";
import { toast } from "react-toastify";
import { isEmail } from "validator";
import { get } from "lodash";
import { Container } from "../../styles/GlobalStyles.js";
import { Form } from "./styled.js";
import axios from "../../services/axios.js";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    let formErrors = false;
    if (nome.length < 3 || nome.length > 255) {
      formErrors = true;
      toast.error("Nome deve ter entre 3 e 255 caracteres");
    }
    if (!isEmail(email)) {
      formErrors = true;
      toast.error("Email invalido");
    }
    if (password.length < 6 || password.length > 50) {
      formErrors = true;
      toast.error("Senha deve ter entre 5 e 50 caracteres");
    }
    if (formErrors) return;
    try {
      await axios.post("/users", {
        nome,
        password,
        email,
      });
      toast.success("Voce fez seu cadastro");
      navigate("/login");
    } catch (e) {
      const errors = get(e, "response.data.errors", []);
      errors.map((error) => toast.error(error));
    }
  }
  return (
    <Container>
      <h1>Crie a sua conta</h1>
      <Form onSubmit={handleSubmit}>
        <label htmlFor="nome">
          Nome:
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome"
          />
        </label>
        <label htmlFor="email">
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Seu email"
          />
        </label>
        <label htmlFor="password">
          Senha:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Sua senha"
          />
        </label>
        <button type="submit">Criar minha conta</button>
      </Form>
    </Container>
  );
}
