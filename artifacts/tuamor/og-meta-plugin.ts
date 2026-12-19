import type { Plugin } from 'vite';

/** Endereço público do site. Os crawlers (WhatsApp etc.) exigem URL absoluta na imagem. */
const SITE_URL = 'https://tuamor.com.br';

type Meta = { title: string; description: string };

const DEFAULT: Meta = {
  title: 'TuAmor — um gesto de cada vez',
  description:
    'Pequenas ações para cuidar da relação no meio da vida real. Entre na lista de espera do TuAmor.',
};

const ROUTES: Record<string, Meta> = {
  '/': DEFAULT,
  '/comece': {
    title: 'TuAmor — Comece hoje, 7 dias de Premium grátis',
    description:
      '5 minutos por dia, só você precisa fazer. Entre na lista de espera do TuAmor e ganhe 7 dias de Premium grátis.',
  },
  '/raio-x': {
    title: 'Raio-X do casal | TuAmor',
    description: '6 perguntas, 1 minuto. Descubra em que fase está a casinha de vocês.',
  },
  '/privacidade': {
    title: 'Política de Privacidade | TuAmor',
    description: 'Como o TuAmor cuida dos seus dados na lista de espera, conforme a LGPD.',
  },
  '/termos': {
    title: 'Termos de Uso | TuAmor',
    description: 'As regras de uso do TuAmor, da lista de espera, do Premium e das indicações.',
  },
  '/video': {
    title: 'Conheça o TuAmor em vídeo | TuAmor',
    description: 'O João-de-barro conta como o TuAmor ajuda casais a cuidar da relação, um gesto de cada vez.',
  },
  '/gesto': {
    title: 'Você recebeu um gesto | TuAmor',
    description: 'Alguém quer cuidar de vocês hoje. Veja o gesto que chegou para você.',
  },
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function render(html: string, route: string, meta: Meta) {
  const url = `${SITE_URL}${route === '/' ? '/' : route}`;
  const image = `${SITE_URL}/og-image.png`;
  const stripped = html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+(name|property)="(description|og:[^"]*|twitter:[^"]*)"[^>]*>\s*/gi, '');
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta property="og:site_name" content="TuAmor" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="João-de-barro ao lado da casinha do TuAmor" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ');
  return stripped.replace('</head>', `    ${tags}\n  </head>`);
}

export function ogMeta(): Plugin {
  return {
    name: 'tuamor-og-meta',
    enforce: 'post',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const path = (ctx.originalUrl ?? '/').split('?')[0].replace(/\/+$/, '') || '/';
        return render(html, path, ROUTES[path] ?? DEFAULT);
      },
    },
    generateBundle(_o, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') return;
      const base = String(index.source);
      for (const route of Object.keys(ROUTES)) {
        if (route === '/') continue;
        this.emitFile({
          type: 'asset',
          fileName: `${route.slice(1)}/index.html`,
          source: render(base, route, ROUTES[route]),
        });
      }
    },
  };
}
