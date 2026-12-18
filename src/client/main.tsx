import { render } from "preact";

import { getGlobal } from "#lib";

import { App } from "./App.tsx";
import { observeDarkMode } from "./tools.ts";

import "#main.css";

observeDarkMode((isDark) => {
  getGlobal().document?.body.classList[isDark ? "add" : "remove"]("dark");
});

const appElement = getGlobal().document?.getElementById("app");

if (appElement != null) {
  render(<App />, appElement);
}
