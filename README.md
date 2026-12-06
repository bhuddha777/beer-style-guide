# 🍺 Beer Style Guide / Guia de Estilos de Cerveja

**English** · [Português](#português)

A tiny, offline, bilingual (English / Brazilian Portuguese) lookup app for homebrewers. Type a style name or number and get the full BJCP 2021 description: overall impression, aroma, appearance, flavor, mouthfeel, history, ingredients, style comparison, entry instructions, and the vital statistics (OG, FG, ABV, IBU, SRM) with visual range bars and an SRM color swatch.

## Features

- **Single HTML file**: open `index.html` in any browser, no server or internet needed.
- **EN / PT toggle**: remembered between visits; defaults to your browser language.
- **Smart search**: by number (`21A`), name (`hazy`), category, or tags, accent-insensitive, in either language (`trigo` finds wheat beers).
- **Keyboard friendly**: ↑/↓ to move, Enter to open, Esc to close.
- **Deep links**: `index.html#10C` opens a style directly.
- **Copy button**: copies the whole description as plain text.
- Light and dark themes (follows your OS).

## Usage

Download `index.html` and double-click it. That's it.

## Development

```
data/styles.en.json      BJCP 2021 styles (English, full records)
data/styles.pt-BR.json   Portuguese overlay: translated text fields keyed by style number
src/template.html        App source (HTML/CSS/JS)
build.js                 Embeds both data files into the template → index.html
```

Requires Node.js (any recent version), no dependencies:

```
node build.js
```

Style names, tags, and commercial examples stay in English, as in the official guidelines. Any field missing from the Portuguese overlay falls back to English.

## Credits and license

Style data and text come from the **[BJCP 2021 Style Guidelines](https://www.bjcp.org/)**, © Beer Judge Certification Program, Inc. The Portuguese translation is unofficial and is not endorsed by the BJCP. The code (template and build script) is released under the MIT License; see [LICENSE](LICENSE).

---

## Português

Um aplicativo pequeno, offline e bilíngue (inglês / português do Brasil) para cervejeiros caseiros consultarem estilos. Digite o nome ou o número do estilo e veja a descrição completa do BJCP 2021: impressão geral, aroma, aparência, sabor, sensação na boca, história, ingredientes, comparação com outros estilos, instruções de inscrição e as estatísticas vitais (OG, FG, ABV, IBU, SRM) com barras de faixa e a cor SRM.

### Recursos

- **Um único arquivo HTML**: abra o `index.html` em qualquer navegador, sem servidor nem internet.
- **Botão EN / PT**: a escolha fica salva; o padrão segue o idioma do navegador.
- **Busca inteligente**: por número (`21A`), nome (`hazy`), categoria ou tags, sem se importar com acentos, nos dois idiomas (`trigo` encontra as cervejas de trigo).
- **Teclado**: ↑/↓ navega, Enter abre, Esc fecha.
- **Links diretos**: `index.html#10C` abre o estilo direto.
- **Botão Copiar**: copia a descrição inteira em texto puro.
- Tema claro e escuro (segue o sistema).

### Como usar

Baixe o `index.html` e dê dois cliques. Pronto.

### Desenvolvimento

Precisa do Node.js (qualquer versão recente), sem dependências. Edite `src/template.html` ou os arquivos em `data/` e rode:

```
node build.js
```

Os nomes dos estilos, as tags e os exemplos comerciais ficam em inglês, como nas diretrizes oficiais. Qualquer campo que faltar na tradução usa o texto em inglês.

### Créditos e licença

Os dados e textos dos estilos vêm do **[BJCP 2021 Style Guidelines](https://www.bjcp.org/)**, © Beer Judge Certification Program, Inc. A tradução para o português não é oficial nem endossada pelo BJCP. O código (template e script de build) está sob a Licença MIT; veja [LICENSE](LICENSE).
