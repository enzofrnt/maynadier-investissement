import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';

import { App } from './App';
import { PATHS } from './config/site';

export const pagePaths: string[] = Object.values(PATHS);

/** Les balises que React sort en tête du rendu et qui vont dans <head>. */
const HEAD_TAGS = /^(?:<title>.*?<\/title>|<meta[^>]*>|<link[^>]*>)+/s;

export function renderPage(path: string) {
  const output = renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const head = HEAD_TAGS.exec(output)?.[0] ?? '';
  return { head, html: output.slice(head.length) };
}
