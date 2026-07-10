import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Esse é o ponto de partida da aplicação: pego a div "root" do index.html
// e renderizo o componente App dentro dela.
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
