import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Envolve tabelas markdown num contêiner com rolagem horizontal,
// para não estourar a largura no mobile nem exigir edição nos .md.
function rehypeTabelaWrap() {
  return (tree) => {
    const visit = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        visit(child);
        if (child.tagName === 'table') {
          return {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['tabela-wrap'],
              tabIndex: 0,
              role: 'region',
              ariaLabel: 'Tabela com rolagem horizontal',
            },
            children: [child],
          };
        }
        return child;
      });
    };
    visit(tree);
  };
}

export default defineConfig({
  site: 'https://infoguiasaopaulo.com.br',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [rehypeTabelaWrap],
  },
});
