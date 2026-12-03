# Fornalle · site institucional B2B

Site de uma indústria de alimentos **fictícia**, a Fornalle, que fabrica pães, biscoitos e massas secas e vende para varejo, atacado, food service e exportação. O projeto simula um trabalho entregue a um cliente real: além da página institucional, traz um painel de indicadores, um simulador logístico e rastreio de lote.

> **Todos os dados, nomes, selos, fichas técnicas e números deste site são fictícios**, criados só para o portfólio.

🔗 **Ver o site:** _[link do GitHub Pages aqui]_

![Prévia do site Fornalle](https://placehold.co/1200x630?text=Coloque+aqui+um+print+do+site)
<!-- Dica: troque a imagem acima por um print real, salvo por exemplo em documentacao/preview.png -->

---

## O que o projeto mostra

| Área | O que demonstra |
|---|---|
| **Painel de indicadores** (`painel.html`) | Dashboard no estilo Power BI: faturamento por canal, produção mensal e OTIF, com filtros de período e canal, tabela acessível e download em CSV. Cada indicador vem com a fórmula em JavaScript e a equivalente em **DAX** (OTIF, ticket médio, variação com `DATEADD`). |
| **Simulador de pedido** | Converte o volume mensal em caixas, paletes e contêineres conforme o produto e o destino, e leva o resultado para o formulário de orçamento. |
| **Embarque no Porto de Santos** | Animação das etapas de exportação, do carregamento na fábrica à saída do navio para a América Latina. |
| **Rastreio de lote** | Lê códigos no padrão `FN-AAMMDD-L`, valida a data e mostra em que etapa o lote está. |
| **Catálogo com filtros** | Filtros por canal, embalagem e validade, com 13 fichas técnicas em PDF. |
| **Mapa de atuação** | Mapa em SVG feito à mão a partir de dados públicos (IBGE e Natural Earth), sem biblioteca. |
| **Calendário de vendas** | Sazonalidade dos produtos ao longo do ano. |
| **Três idiomas** | Português, inglês e espanhol, com a escolha guardada no navegador. |
| **Bastidores** (`bastidores.html`) | Estudo de caso explicando as decisões de cores, tipografia, estrutura, acessibilidade e desempenho. |

## Como foi construído

- **HTML, CSS e JavaScript puros**, sem frameworks nem bibliotecas. Todo o código está comentado em português.
- **Mobile first:** o layout começa no celular (a partir de 320 px) e cresce até telas grandes.
- **Acessibilidade (WCAG 2.1 AA):** contraste conferido, navegação completa pelo teclado, leitor de tela, alvos de toque de 44 px e respeito à opção "reduzir movimento" do sistema.
- **SEO:** títulos em ordem, descrições, Open Graph e dados estruturados (schema.org).
- **Desempenho:** carregamento em cerca de 150 ms (sem contar as fotos), sem deslocamento de layout (CLS 0).
- **Testes:** varredura automática com Playwright, axe-core, html-validate e csstree-validator em 3 idiomas e em telas de celular, tablet e computador. O resultado está em [`documentacao/relatorio-testes.md`](documentacao/relatorio-testes.md).

### Tecnologias

`HTML5` · `CSS3` (Grid, Flexbox, variáveis, `clamp()`) · `JavaScript` (ES6+) · `SVG` · `Canvas` · `DAX` (nas explicações do painel) · Google Fonts (Archivo e Plus Jakarta Sans) · fotos do Unsplash

## Como rodar

Não precisa instalar nada.

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/Jessica-Fuentess/Site_Fornalle.git
   ```
2. Abra o `index.html` no navegador.

Para testar como um site de verdade (recomendado), rode um servidor local na pasta:
```bash
python -m http.server 8000
```
e acesse `http://localhost:8000`.

## Estrutura de pastas

```
Site_Fornalle/
├── index.html          # página principal
├── painel.html         # painel de indicadores (dados fictícios)
├── bastidores.html     # estudo de caso: como o site foi feito
├── js/
│   └── traducoes.js    # dicionário PT / EN / ES
├── fichas/             # 13 fichas técnicas em PDF (fictícias)
└── documentacao/
    ├── decisoes.md           # decisões do projeto
    ├── empresa-fornalle.md   # perfil da empresa fictícia
    ├── identidade-visual.md  # cores, tipografia e logo
    └── relatorio-testes.md   # relatório dos testes
```

## Identidade visual

| Cor | Hex | Uso |
|---|---|---|
| Farinha | `#F8F7F4` | fundo |
| Casca | `#2B1B12` | títulos e texto |
| Brasa | `#B93A16` | botões e destaques |
| Oliva | `#21392D` | faixas e rodapé |
| Trigo | `#E9B44C` | detalhes |

## Autora

**Jéssica Fuentes**, analista de dados e BI em transição de carreira depois de 18 anos em comércio exterior, logística e operações. Por isso o site tem OTIF, paletes, contêineres e o Porto de Santos.

- LinkedIn: [linkedin.com/in/jessica-fuentess](https://www.linkedin.com/in/jessica-fuentess/)
- GitHub: [github.com/Jessica-Fuentess](https://github.com/Jessica-Fuentess)

---

<sub>Fotos: Unsplash. Mapa: IBGE e Natural Earth (domínio público). Empresa, marcas, selos e dados são fictícios.</sub>
