import "./styles/tokens.css";
import "./styles/global.css";

import { createApp } from "./app/create-app";
import { createPlatformAdapter } from "./platform/platform";

const root = document.querySelector<HTMLElement>("#app");

if (!root) {
  throw new Error("MarenTV application root (#app) is missing.");
}

const platform = createPlatformAdapter();
createApp(root, platform);
