import React from "react";
import { Routes, Route } from "react-router-dom";
import MyRoute from "./MyRoute.js";
import Login from "../pages/Login/Index.js";
import Aluno from "../pages/Aluno/Index.js";
import Alunos from "../pages/Alunos/Index.js";
import Register from "../pages/Register/Index.js";
import Fotos from "../pages/Fotos/Index.js";
import Page404 from "../pages/Page404/index.js";
import Home from "../pages/Home/index.js";
import { toast } from "react-toastify";

export default function AppRoutes() {
  toast.success("oie");
  toast.error("oie");
  return (
    <Routes>
      <Route
        exact
        path="/"
        element={<MyRoute component={Alunos} isClosed={false} />}
      />
      <Route
        exact
        path="/aluno/:id/edit"
        element={<MyRoute component={Aluno} isClosed />}
      />
      <Route
        exact
        path="/aluno/"
        element={<MyRoute component={Aluno} isClosed />}
      />
      <Route
        exact
        path="/register"
        element={<MyRoute component={Register} />}
      />
      <Route
        exact
        path="/fotos/:id"
        element={<MyRoute component={Fotos} isClosed />}
      />

      <Route exact path="/login" element={<MyRoute component={Login} />} />
      <Route exact path="*" element={<MyRoute component={Page404} />} />
    </Routes>
  );
}
