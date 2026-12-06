import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './AppRoutes';
import { buildJsonLdGraph, getRouteSeoMeta, PRERENDER_ROUTES } from './data/seoConfig';

export { PRERENDER_ROUTES };

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
  const meta = getRouteSeoMeta(url);
  const jsonLd = buildJsonLdGraph(url);
  return { html, meta, jsonLd };
}
