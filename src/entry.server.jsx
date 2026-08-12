import React from "react";
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";

import { routes } from "./router";
import "./index.css";

const { query, dataRoutes } = createStaticHandler(routes);

export async function render(url) {
  const request = new Request(url);

  const context = await query(request);

  if (context instanceof Response) {
    return {
      response: context,
      html: "",
    };
  }

  const router = createStaticRouter(dataRoutes, context);

  const html = renderToString(
    <React.StrictMode>
      <StaticRouterProvider
        router={router}
        context={context}
      />
    </React.StrictMode>
  );

  return {
    html,
  };
}