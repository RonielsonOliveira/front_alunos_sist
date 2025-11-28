import React from "react";
import { get } from "lodash";
import { Container } from "../../styles/GlobalStyles.js";
import Loading from "../../components/Loading";
import { Title, Form } from "./styled.js";
import axios from "../../services/axios.js";
import history from "../../services/history.js";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import * as actions from "../../store/modules/auth/actions.js";
export default function Fotos({ match }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const [isLoading, setIsLoading] = React.useState(false);
  const [foto, setFoto] = React.useState("");

  React.useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const { data } = await axios.get(`/alunos/${id}`);
        setFoto(get(data, "Fotos[0].url", ""));
        setIsLoading(false);
      } catch (error) {
        toast.error("Error ao obter imagem");
        setIsLoading(false);
        navigate("/");
      }
    };
    getData();
  }, [id]);
  const handleChange = async (e) => {
    const file = e.target.files[0];
    const fotoURL = URL.createObjectURL(file);

    setFoto(fotoURL);
    const formData = new FormData();
    formData.append("aluno_id", id);
    formData.append("foto", file);
    try {
      setIsLoading(true);
      await axios.post("/fotos/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      toast.success("Foto enviado com sucesso");
      setIsLoading(false);
      navigate("/");
    } catch (error) {
      setIsLoading(false);
      const { status } = get(error, "response", "");
      toast.error("Erro ao enviar a foto");
      if (status === 401) dispatchEvent(useActionState.loginFailure());
    }
  };
  return (
    <Container>
      <Loading isLoading={isLoading} />
      <Title>Fotos</Title>
      <Form>
        <label htmlFor="foto">
          {foto ? <img src={foto} alt="Foto" /> : "Selecionar"}
          <input
            type="file"
            id="foto"
            accept="image/"
            onChange={handleChange}
          />
        </label>
      </Form>
    </Container>
  );
}
