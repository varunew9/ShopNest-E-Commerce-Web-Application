import React from "react";
import { renderToString } from "react-dom/server";

import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router";

import { routes } from "./router";

// Create the static handler once when the server module loads.
const { query, dataRoutes } = createStaticHandler(routes);

export async function render(url) {
  // Convert the incoming URL into a Request.
  const request = new Request(url, {
    method: "GET",
  });

  // Let React Router resolve the URL and execute loaders.
  const context = await query(request);

  // Handle redirects/responses returned by loaders.
  if (context instanceof Response) {
    return {
      response: context,
      html: "",
    };
  }

  // Create a router specifically for SSR.
  const router = createStaticRouter(dataRoutes, context);

  // Render the matched route tree.
  const html = renderToString(
    <React.StrictMode>
      <StaticRouterProvider router={router} context={context} />
    </React.StrictMode>
  );

  return {
    html,
  };
}
