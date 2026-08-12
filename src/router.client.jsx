import { createBrowserRouter } from "react-router";

import { routes } from "./router";

export function createAppRouter() {
  return createBrowserRouter(routes);
}
