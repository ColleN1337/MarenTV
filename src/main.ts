import "./styles/tokens.css";
import "./styles/app.css";

import { bootstrapApp } from "./app/bootstrap";

const root = document.querySelector<HTMLElement>("#app");

if (!root) {
  throw new Error("MarenTV root element (#app) was not found.");
}

bootstrapApp(root);
