import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile, readdir } from 'node:fs/promises';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  for (const file of (await readdir('.')).filter(file => file.endsWith('.html'))) {
    const name = file.replace('.html', '');
    const { default: Page } = await server.ssrLoadModule(`/src/pages/${name}.jsx`);
    const markup = renderToString(React.createElement(Page));
    const html = await readFile(file, 'utf8');
    await writeFile(file, html.replace(/<div id="root">[\s\S]*<\/div><script type="module"/, `<div id="root">${markup}</div><script type="module"`));
  }
} finally {
  await server.close();
}
