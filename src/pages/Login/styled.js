import styled from "styled-components";
import { primaryColor } from "../../config/colors.js";

export const Title = styled.h1`
  background: ${primaryColor};
  border-radius: 4px;
  color: #fff;
  justify-content: center;
  align-items: center;
  display: flex;
  small {
    font-size: 12pt;
    margin-left: 15px;
    color: aqua;
  }
`;

export const Form = styled.form`
  margin-top: 20px;
  display: flex;
  flex-direction: column;

  input {
    margin-bottom: 20px;
    height: 40px;
    padding: 0 10px;
    border-radius: 4px;
    border: 1px solid #ddd;
  }
  button {
    background-color: ${primaryColor};
  }
`;
