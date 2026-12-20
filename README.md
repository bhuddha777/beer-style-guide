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
- **Reference homebrew recipe** for every style, linked to the [BeerSmith Recipe Cloud](https://beersmithrecipes.com/) (see below how they were picked).
- **Reference beers**: a classic commercial example for each style plus Brazilian examples where there is a well-known one; you can also search by beer name (`eisenbahn`, `duvel`).
- Light and dark themes (follows your OS).

## Usage

Download `index.html` and double-click it. That's it.

### On your phone

- **Android**: download `beer-style-guide.apk` from the [latest release](https://github.com/bhuddha777/beer-style-guide/releases/latest) and open it (allow installs from your browser or file manager when asked). It is a debug-signed build, not from the Play Store.
- **iPhone / iPad**: open the [web app](https://bhuddha777.github.io/beer-style-guide/) in Safari, tap Share → **Add to Home Screen**. It opens full screen and works offline. The release also has `beer-style-guide-unsigned.ipa`, which iOS only installs after you sign it with your own Apple ID (e.g. AltStore or Sideloadly).
- Android users can also install the web app from Chrome (menu → **Install app**).

The apps are built by [.github/workflows/mobile.yml](.github/workflows/mobile.yml) with [Capacitor](https://capacitorjs.com/): push a `v*` tag to publish a new release.

## Development

```
data/styles.en.json      BJCP 2021 styles (English, full records)
data/styles.pt-BR.json   Portuguese overlay: translated text fields keyed by style number
data/recipes.json        Reference BeerSmith recipe per style (link, rating, vitals, author)
data/references.json     Reference commercial beers per style (classic + Brazilian)
src/template.html        App source (HTML/CSS/JS)
build.js                 Embeds all data files into the template → index.html
```

Requires Node.js (any recent version), no dependencies:

```
node build.js
```

### How the reference recipes were picked

For each style, in this order:

1. **Top rated**: the best rated recipe (≥ 4 stars, most ratings as tiebreak) whose declared style matches and whose OG, IBU and ABV fall inside the style's BJCP range (small tolerance). 79 styles.
2. **Most commented**: for styles still missing, the most commented recipes list. 1 style (30B, a pumpkin ale).
3. **Whole site**: a site-wide search sorted by rating, with a slightly wider tolerance. 36 styles, some of them not rated yet.

The recipe's own declared style (sometimes from an older BJCP edition) is shown next to it. Recipes belong to their authors; the app only links to them.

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
- **Receita caseira de referência** para cada estilo, com link para o [BeerSmith Recipe Cloud](https://beersmithrecipes.com/). Primeiro entre as mais bem avaliadas, depois entre as mais comentadas e, por fim, numa busca no site todo, sempre conferindo se OG, IBU e ABV batem com o estilo.
- **Cervejas de referência**: um exemplo comercial clássico por estilo e exemplos brasileiros quando há um conhecido; dá para buscar pelo nome da cerveja (`eisenbahn`, `duvel`).
- Tema claro e escuro (segue o sistema).

### Como usar

Baixe o `index.html` e dê dois cliques. Pronto.

#### No celular

- **Android**: baixe o `beer-style-guide.apk` na [última release](https://github.com/bhuddha777/beer-style-guide/releases/latest) e abra (autorize a instalação pelo navegador ou gerenciador de arquivos quando pedir). É um build assinado com chave de debug, fora da Play Store.
- **iPhone / iPad**: abra o [app web](https://bhuddha777.github.io/beer-style-guide/) no Safari, toque em Compartilhar → **Adicionar à Tela de Início**. Abre em tela cheia e funciona offline. A release também tem o `beer-style-guide-unsigned.ipa`, que o iOS só instala depois de assinado com o seu Apple ID (por exemplo, AltStore ou Sideloadly).
- No Android também dá para instalar o app web pelo Chrome (menu → **Instalar app**).

### Desenvolvimento

Precisa do Node.js (qualquer versão recente), sem dependências. Edite `src/template.html` ou os arquivos em `data/` e rode:

```
node build.js
```

Os nomes dos estilos, as tags e os exemplos comerciais ficam em inglês, como nas diretrizes oficiais. Qualquer campo que faltar na tradução usa o texto em inglês.

### Créditos e licença

As receitas são dos seus autores no BeerSmith Recipe Cloud; o app só aponta para elas. Os dados e textos dos estilos vêm do **[BJCP 2021 Style Guidelines](https://www.bjcp.org/)**, © Beer Judge Certification Program, Inc. A tradução para o português não é oficial nem endossada pelo BJCP. O código (template e script de build) está sob a Licença MIT; veja [LICENSE](LICENSE).
