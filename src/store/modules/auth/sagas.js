import { call, put, all, takeLatest } from "redux-saga/effects";
import { toast } from "react-toastify";
import { get } from "lodash";
import * as actions from "./actions.js";
import * as types from "../types.js";
import axios from "../../../services/axios.js";
import history from "../../../services/history.js";

function* loginRequest({ payload }) {
  try {
    const response = yield call(axios.post, "/tokens", payload);
    const { token, user } = response.data;
    yield put(actions.loginSuccess({ token, user }));
    toast.success("Voce fez login");
    axios.defaults.headers.Authorization = `${token}`;
    history.push(payload.prevPath);
  } catch (error) {
    toast.error("Usuario ou senha invalidos");

    yield put(actions.loginFailure());
  }
}

function* persistRehydrate({ payload }) {
  const token = get(payload, "auth.token", "");
  if (!token) return;
  axios.defaults.headers.Authorization = `${token}`;
  console.log("HEADER DEFINIDO:", axios.defaults.headers.Authorization);
}

function* registerRequest({ payload }) {
  const { id, nome, email, password } = payload;
  try {
    if (id) {
      yield call(axios.put, "/users", {
        email,
        nome,
        password: password || undefined,
      });
      toast.success("conta alterada com sucesso");
      yield put(actions.registerUpdatedSuccess({ nome, email, password }));
    } else {
      yield call(axios.post, "/users", {
        email,
        nome,
        password,
      });
      toast.success("conta criada com sucesso");
      yield put(actions.registerCreatedSuccess({ nome, email, password }));
    }
  } catch (e) {
    const errors = get(e, "response.data.error", []);
    const status = get(e, "response.status", []);
    if (status == 401) {
      toast.error("Voce precisa fazer login novamente");
      yield put(actions.loginFailure());
    }
    if (errors.length > 0) {
      errors.map((error) => toast.error(error));
    } else {
      toast.error("Erro desconhecido");
    }
    console.log(e);
    return yield put(actions.registerFailure());
  }
}
export default all([
  takeLatest(types.LOGIN_REQUEST, loginRequest),
  takeLatest(types.PERSIST_REHYDRATE, persistRehydrate),
  takeLatest(types.REGISTER_REQUEST, registerRequest),
]);
