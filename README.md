# Fornalle

**Site institucional de uma indústria de pães, biscoitos e massas que vende para outras empresas.**

[Ver o site no ar](https://jessica-fuentess.github.io/Site_Fornalle/) | [Abrir o painel de indicadores](https://jessica-fuentess.github.io/Site_Fornalle/painel.html) | [Ler como o site foi feito](https://jessica-fuentess.github.io/Site_Fornalle/bastidores.html)

![Painel de indicadores da Fornalle, com faturamento, toneladas vendidas, OTIF e ticket médio](documentacao/painel.png)

A Fornalle não existe. Criei a empresa, os produtos e os números para montar o tipo de site que uma indústria de verdade encomendaria. Quem compra aqui é uma rede de supermercados, um atacadista, uma cozinha industrial ou um distribuidor no Chile. Então o site responde às perguntas dessas pessoas: o que vocês fabricam, quanto cabe num contêiner, de onde saiu este lote e como eu peço um orçamento.

## O que dá para fazer no site

**Simular um pedido.** Você escolhe o produto, o volume por mês e o destino, e o site calcula na hora quantas caixas, paletes e contêineres isso dá. Com um clique, a simulação vai para o formulário de orçamento.

**Rastrear um lote.** Digite um código como `FN-261128-A` e o site lê a data de fabricação e mostra em que etapa o lote está, da fábrica ao cliente.

**Acompanhar um embarque.** Uma animação mostra o caminho da exportação, da fábrica ao Porto de Santos e do porto à América Latina.

**Ver os indicadores.** O painel traz faturamento por canal, produção mensal e OTIF, com filtros de período e de canal, tabela de dados e download em CSV. Cada indicador vem com a fórmula em JavaScript e a mesma conta em DAX, como seria no Power BI.

**Consultar o catálogo.** 13 produtos com filtros por canal, embalagem e validade, cada um com sua ficha técnica em PDF.

Também tem mapa de atuação, calendário de vendas por estação e o site inteiro em português, inglês e espanhol.

## Por que um site de indústria

Trabalhei 18 anos com comércio exterior, logística e operações antes de migrar para dados e BI. OTIF, paletização, contêiner e porto fizeram parte do meu dia a dia. Quis um projeto em que esse conhecimento aparecesse junto com o técnico: o painel conversa com a operação, e o simulador usa as contas que um comprador faria de verdade.

## Como foi feito

Escrevi tudo em HTML, CSS e JavaScript, sem framework e sem biblioteca. O mapa é um SVG desenhado a partir de dados do IBGE e do Natural Earth, e os gráficos do painel são feitos à mão. O código está comentado em português.

Alguns cuidados que fazem diferença para quem usa:

- **Funciona no celular.** O layout foi pensado primeiro para telas de 320 px e cresce até o computador.
- **Acessível.** Passa nas verificações automáticas de acessibilidade (WCAG 2.1 AA), funciona só com teclado e com leitor de tela, e desliga as animações para quem pede menos movimento no sistema.
- **Leve.** A página principal carrega em cerca de 150 ms, sem contar as fotos, e nada pula de lugar enquanto carrega.
- **Testado.** Rodei testes automáticos em 3 idiomas e em telas de celular, tablet e computador. O que encontrei e corrigi está no [relatório de testes](documentacao/relatorio-testes.md).

As escolhas de cor, fonte e estrutura estão explicadas na página [Bastidores](https://jessica-fuentess.github.io/Site_Fornalle/bastidores.html) e na pasta [documentacao](documentacao/).

## Para rodar no seu computador

Não precisa instalar nada. Baixe o repositório e abra o `index.html` no navegador.

```bash
git clone https://github.com/Jessica-Fuentess/Site_Fornalle.git
```

Para que tudo funcione como no site publicado, rode um servidor local dentro da pasta e abra `http://localhost:8000`:

```bash
python -m http.server 8000
```

## Organização dos arquivos

```
index.html        página principal
painel.html       painel de indicadores
bastidores.html   como o site foi feito
js/               traduções para inglês e espanhol
fichas/           fichas técnicas em PDF
documentacao/     decisões, identidade visual e relatório de testes
```

## Sobre mim

Sou Jéssica Fuentes, analista de dados e BI em São Paulo. Trabalho com SQL, Power BI, Excel e Python, e também desenvolvo sites como este para empresas.

Se você está contratando ou quer um projeto parecido para a sua empresa, me chame no [LinkedIn](https://www.linkedin.com/in/jessica-fuentess/). Mais projetos no meu [GitHub](https://github.com/Jessica-Fuentess).

---

<sub>A Fornalle é uma empresa fictícia. Produtos, selos, fichas técnicas e números foram criados para este portfólio. Fotos do Unsplash; mapa com dados do IBGE e do Natural Earth.</sub>
