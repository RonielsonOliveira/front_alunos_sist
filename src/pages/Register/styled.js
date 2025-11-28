import styled from "styled-components";
import * as colors from "../../config/colors.js";

export const Title = styled.h1``;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  label {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
  }

  input {
    font-size: 18px;
    border: 1px solid #ddd;
    height: 40px;
    padding: 0 10px;
    border-radius: 4px;
    margin-top: 5px;

    &:focus {
      border: 1px solid ${colors.primaryColor};
    }
  }
  button {
    background-color: ${colors.primaryColor};
  }
`;
