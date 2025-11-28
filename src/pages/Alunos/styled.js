import styled from "styled-components";
import { Link } from "react-router-dom";
import { primaryColor } from "../../config/colors";
export const AlunoContainer = styled.div`
  margin-top: 20px;

  div {
    display: grid;
    grid-template-columns: 15px 1fr 1fr 8px 8px; /* colunas: foto | nome | email | editar | excluir */
    align-items: center; /* alinha tudo verticalmente */
    gap: 15px; /* espaço horizontal entre colunas */
    padding: 10px 0;
  }

  div + div {
    border-top: 1px solid #eee;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;
export const ProfilePicture = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f5f5f5;

  img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
  }
`;

export const NovoAluno = styled(Link)`
  display: block;
  color: #fff;
  background-color: ${primaryColor};

  width: 100px;
  height: 55px;
  text-align: center;
  padding: 20px 0 10px 0;
  border-radius: 8px;
  text-decoration: none;
`;
export const Title = styled.h1`
  text-align: center;
  margin-left: 20px;
`;
