import * as types from "../types.js";
import axios from "../../../services/axios.js";
const initialState = {
  isLoggedIn: false,
  token: false,
  user: {},
  isLoading: false,
  createdSuccess: false,
  loginSuccess: false,
};
export default function (state = initialState, action) {
  switch (action.type) {
    case types.LOGIN_SUCCESS: {
      const newState = { ...state };
      newState.isLoggedIn = true;
      newState.token = action.payload.token;
      newState.user = action.payload.user;
      newState.isLoading = false;
      newState.loginSuccess = true;
      return newState;
    }
    case types.LOGIN_FAILURE: {
      delete axios.defaults.headers.Authorization;
      const newState = { ...initialState };
      return newState;
    }

    case types.LOGIN_REQUEST: {
      const newState = { ...state };
      newState.isLoading = true;
      newState.loginSuccess = false;
      return newState;
    }
    case types.REGISTER_UPDATED_SUCCESS: {
      const newState = {
        ...state,
        user: {
          nome: action.payload.nome,
          email: action.payload.email,
        },
        isLoading: false,
        createdSuccess: false,
      };

      return newState;
    }
    case types.REGISTER_CREATED_SUCCESS: {
      const newState = { ...state };
      newState.isLoading = false;
      newState.createdSuccess = true;
      return newState;
    }
    case types.REGISTER_FAILURE: {
      const newState = { ...state };
      newState.isLoading = false;
      newState.createdSuccess = false;
      return newState;
    }
    case types.REGISTER_REQUEST: {
      const newState = { ...state };
      newState.isLoading = true;
      newState.createdSuccess = false;
      return newState;
    }
    case types.CLEAR_REGISTER_SUCCESS: {
      return { ...state, createdSuccess: false };
    }
    case types.CLEAR_LOGIN_SUCCESS: {
      return { ...state, loginSuccess: false };
    }
    default: {
      return state;
    }
  }
}
