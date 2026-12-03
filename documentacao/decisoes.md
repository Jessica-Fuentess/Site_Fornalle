# Site Fornalle: decisões do projeto

Resumo de tudo o que foi decidido antes de começar o código. Os detalhes completos estão em
`empresa-fornalle.md` (conteúdo da empresa), `identidade-visual.md` (visual e estrutura) e
`frontend-design.md` (guia de design que deve ser seguido ao construir).

## 1. O projeto
- **Cliente fictício:** Fornalle, indústria de alimentos (panificados, biscoitos e massas secas).
  Antes se chamava Kora Foods; o nome foi trocado em todos os arquivos.
- **Público do site:** compradores B2B (redes de supermercado, atacadistas, food service e distribuidores
  fora do Brasil), não o consumidor final.
- **Objetivo do site:** gerar pedidos de orçamento (marca Fornalle, marca própria e exportação).
- **Objetivo no portfólio:** parecer um trabalho entregue a um cliente real e chamar a atenção de
  clientes de freelance e de recrutadores.
- **Repositório no GitHub:** `Site_Fornalle`.

## 2. Nome e textos principais
- **Marca:** "Fornalle" sozinho no logo, com a linha de apoio "Pães, biscoitos e massas" embaixo.
  "Fornalle Alimentos" só em contextos formais (rodapé, documentos), se necessário.
- **Slogan (título principal do topo):** "Do grão à gôndola, sem atalhos."
  Escolhido por falar com quem compra para revender ("gôndola") e mostrar a cadeia completa, da farinha
  ao ponto de venda. "Do forno para a sua mesa" foi descartado por ser voltado ao consumidor final.
- **Contato fictício:** comercial@fornalle.com.br, (19) 3000-0000, segunda a sexta, das 8h às 18h.
- **Tom dos textos:** português, direto, do ponto de vista de quem compra. Sem rótulos em letras maiúsculas
  acima dos títulos.

## 3. Cores: "pão saindo do forno"
Fundo claro, texto marrom, vermelho Brasa para ações e faixas em verde Oliva (toque italiano).

| Nome | Hex | Uso |
| --- | --- | --- |
| Farinha | #F8F7F4 | fundo do site |
| Cartão | #FFFFFF | blocos e cartões |
| Linha | #E7E1D8 | bordas finas e divisórias |
| Casca | #2B1B12 | títulos e texto principal |
| Texto suave | #6B5B4F | textos de apoio |
| Brasa | #B93A16 | botões, links, destaques e logo |
| Oliva | #21392D | faixa de números e rodapé |
| Texto na Oliva | #C9D3CC | textos de apoio sobre o Oliva |
| Trigo | #E9B44C | detalhes e ícones (nunca como texto no fundo claro) |

Todas as combinações de texto foram testadas e passam no contraste WCAG AA.
Foram evitadas combinações que hoje parecem "site gerado por IA" (creme com laranja terroso, preto com neon).

## 4. Logo
Quadrado vermelho Brasa com cantos arredondados e um "F" claro, ao lado do nome Fornalle.
O SVG está pronto em `identidade-visual.md`.

## 5. Tipografia
Plus Jakarta Sans (Google Fonts, com `display=swap`), com "Segoe UI" e system-ui de reserva.
Títulos grandes e pesados, com letras um pouco apertadas. Texto corrido em 17 px, linhas curtas.

## 6. Estrutura da página (uma página só)
1. **Topo fixo:** logo, menu (Produtos, Marca própria, Como produzimos, Para quem) e botão "Pedir orçamento".
   No celular, menu de abrir e fechar, acessível pelo teclado.
2. **Abertura:** slogan como título, frase curta sobre o que a Fornalle fabrica e para quem,
   botões "Pedir orçamento" (principal) e "Ver produtos" (secundário).
3. **Produtos:** panificados, biscoitos e massas secas, com os itens de cada linha.
4. **Marca Fornalle ou marca própria:** as duas formas de trabalhar com a empresa, lado a lado.
5. **Como produzimos:** farinha selecionada, laboratório de qualidade, logística própria e embalagens.
6. **Números (faixa Oliva):** desde 2013, 80 pessoas, clientes em 4 canais, exportação para a América Latina.
7. **Para quem:** supermercados, atacadistas, food service e distribuidores fora do Brasil.
8. **Contato:** formulário (nome, empresa, e-mail, telefone, interesse, mensagem) com o botão
   "Enviar pedido de orçamento", e e-mail e horário ao lado.
9. **Rodapé (Oliva):** logo, contato, aviso "Fornalle é uma empresa fictícia, criada para portfólio." e o crédito
   discreto "Desenvolvido por Jéssica Fuentes · LinkedIn · GitHub", com links em nova aba:
   https://www.linkedin.com/in/jessica-fuentess/ e https://github.com/Jessica-Fuentess

## 7. Layout e estilo
- Seções largas, títulos fortes e pouco texto.
- Cartões com cantos de 16 a 20 px, fundo branco, borda fina, sem sombras pesadas.
- Vermelho Brasa só em botões, links e pequenos destaques. Sem degradês de enfeite.

## 8. Animação
- Só uma animação de entrada no topo ao carregar (título, frase e botões em sequência, menos de 1 segundo).
- Reação discreta nos botões e links ao passar o mouse e ao receber foco.
- Nenhuma animação ao rolar nas outras seções.
- Tudo desligado com `prefers-reduced-motion`.
- Motivo: animação em todas as seções atrasa a leitura e parece template; usada com moderação, mostra maturidade.

## 9. Padrões de qualidade
- **Mobile first,** testado em 360, 768 e 1280 px.
- **Acessibilidade:** HTML semântico, um único h1, textos alternativos, `label` nos campos, foco visível, contraste AA.
- **SEO:** `lang="pt-BR"`, title "Fornalle | Pães, biscoitos e massas para supermercados e food service",
  meta description, Open Graph e títulos em ordem.
- **Performance:** imagens WebP com largura e altura, sem bibliotecas, nota alta no Lighthouse.
- **Formato atual:** tudo em um único `index.html` (HTML, CSS e JavaScript puro), abrindo com dois cliques.

## 10. Pendências
- [ ] **Stack:** confirmar se fica em HTML/CSS/JS puro (fase 1, mais simples de publicar no GitHub Pages)
      ou se vai direto para Next.js + Vercel (stack principal do portfólio).
- [ ] **Formulário:** um site estático não envia e-mail sozinho. Decidir entre um serviço como Formspree
      ou um formulário só demonstrativo, com mensagem de confirmação.
- [ ] **Imagens:** definir fotos dos produtos (bancos gratuitos como Unsplash/Pexels, ou ilustrações/ícones próprios),
      sem marcas reais aparecendo nas embalagens.
- [ ] **Imagem de compartilhamento (Open Graph)** para o link no LinkedIn e no WhatsApp.
- [ ] **Fonte:** Plus Jakarta Sans está aprovada, mas é muito comum em templates; avaliar uma fonte de título mais marcante.
- [ ] **Planejar antes de codar:** seguir o `frontend-design.md` (plano de cores, tipografia e layout, revisão contra o brief, só depois o código).
- [ ] **Publicação:** GitHub Pages (ou Vercel, se for Next.js).
- [ ] **Apresentação no portfólio:** README (cliente, problema, solução, tecnologias, prints, link no ar,
      como rodar, aprendizados), commits organizados, post para o LinkedIn e textos curtos para cliente e recrutador.
