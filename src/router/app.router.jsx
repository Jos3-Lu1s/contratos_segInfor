import { createBrowserRouter } from "react-router";
import Login from "../modules/login/login";
// import { ContratoPage } from "../modules/contrato/ContratoPage";
import { ocr } from "../modules/ocr/ocr";
import SegInforLayout from "../modules/layouts/SegInforLayout";
import { lazy } from "react";

const ContratoPage = lazy(()=>import("../modules/contrato/ContratoPage"))

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SegInforLayout,
    children: [
      {
        path: "contrato",
        Component: ContratoPage,
      },
      {
        path: "ocr",
        Component: ocr,
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
]);
