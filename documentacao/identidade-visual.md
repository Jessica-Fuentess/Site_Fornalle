# Identidade visual da Fornalle

A Fornalle é uma indústria séria, que trabalha com escala, mas com cuidado de quem faz comida.
O visual lembra **pão saindo do forno**: fundo claro cor de farinha, texto marrom de casca de pão,
o **vermelho Brasa** como destaque e faixas em **verde Oliva** para dar contraste e um toque italiano.
Muito espaço para respirar.

## Logo
Um quadrado vermelho Brasa de cantos arredondados com um "F" claro. Ao lado, o nome **Fornalle** em texto,
e embaixo, menor, a linha de apoio "Pães, biscoitos e massas".
No rodapé (fundo Oliva), o "F" continua claro e o quadrado continua Brasa.
Use este SVG direto no código:

```html
<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="10" fill="#B93A16"/><path d="M13 9.5v17M13 9.5h10M13 17.5h7.5" fill="none" stroke="#F8F7F4" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
```

## Cores
| Nome | Hex | Uso |
| --- | --- | --- |
| Farinha | #F8F7F4 | fundo do site |
| Cartão | #FFFFFF | blocos e cartões |
| Linha | #E7E1D8 | bordas finas e divisórias |
| Casca | #2B1B12 | títulos e texto principal |
| Texto suave | #6B5B4F | textos de apoio |
| Brasa | #B93A16 | botões, destaques e o logo |
| Oliva | #21392D | faixas escuras (números da empresa, rodapé) |
| Texto na Oliva | #C9D3CC | textos de apoio sobre o fundo Oliva |
| Trigo | #E9B44C | detalhes quentes e ícones dos produtos (sobre o Oliva ou como enfeite, nunca como texto no fundo claro) |

O vermelho Brasa é só para chamar a ação (botões) e para destaques. O resto é claro e calmo,
com o Oliva aparecendo em uma ou duas faixas para dar ritmo à página.
Todas as combinações de texto passam no contraste mínimo de acessibilidade (WCAG AA, 4,5:1):
- Casca sobre Farinha: 15,5:1
- Branco ou Farinha sobre Brasa: 5,3 a 5,7:1
- Farinha sobre Oliva: 11,6:1
- Trigo sobre Oliva: 6,6:1
- Texto na Oliva sobre Oliva: 8,1:1

## Tipografia
- **Plus Jakarta Sans** (Google Fonts), com "Segoe UI" e system-ui de reserva.
- Títulos grandes e pesados, com o espaçamento entre letras um pouco apertado. O título principal pode ocupar 3 linhas.
- Texto corrido em 17 px, com linhas curtas e fáceis de ler.

## Slogan
**Do grão à gôndola, sem atalhos.**
Aparece no título principal do topo da página. Fala com quem compra da Fornalle (supermercados,
atacadistas, food service e exportação): mostra que a empresa cuida de toda a cadeia, da farinha
à entrega no ponto de venda, e "sem atalhos" reforça qualidade e confiança.

## Estrutura da página
1. **Topo fixo:** logo, menu ("Produtos", "Marca própria", "Como produzimos", "Para quem") e o botão
   vermelho Brasa "Pedir orçamento". No celular, o menu vira um botão de abrir e fechar, que funciona pelo teclado.
2. **Abertura:** o slogan como título principal (pode ocupar até 3 linhas), uma frase curta dizendo o que
   a Fornalle fabrica e para quem, o botão principal "Pedir orçamento" e um botão secundário "Ver produtos".
3. **Produtos:** as três linhas (panificados, biscoitos, massas secas) com os itens de cada uma.
4. **Marca Fornalle ou marca própria:** as duas formas de trabalhar com a empresa, lado a lado.
5. **Como produzimos:** farinha selecionada, laboratório de qualidade, logística própria e embalagens.
6. **Números:** faixa em verde Oliva com os números da empresa (desde 2013, 80 pessoas, clientes em 4 canais
   e exportação para a América Latina).
7. **Para quem:** supermercados, atacadistas, food service e distribuidores fora do Brasil.
8. **Contato:** formulário simples (nome, empresa, e-mail, telefone, interesse: marca Fornalle, marca própria
   ou exportação, e mensagem), com e-mail e horário de atendimento ao lado. O botão diz "Enviar pedido de orçamento".
9. **Rodapé (fundo Oliva):** logo, contato, o aviso "Fornalle é uma empresa fictícia, criada para portfólio."
   e, numa linha pequena e discreta, "Desenvolvido por Jéssica Fuentes · LinkedIn · GitHub", com os links abrindo
   em nova aba (`target="_blank" rel="noopener"`):
   LinkedIn https://www.linkedin.com/in/jessica-fuentess/ e GitHub https://github.com/Jessica-Fuentess.

## Estilo
- Seções largas, com títulos fortes e pouco texto.
- Cartões com cantos arredondados (16 a 20 px), fundo branco e borda fina na cor Linha, sem sombras pesadas.
- O vermelho Brasa aparece só em botões, links e pequenos destaques. Não usar degradês como enfeite.
- Textos em português, diretos, do ponto de vista de quem compra. Sem rótulos em letras maiúsculas acima dos títulos.

## Movimento
- **Topo:** uma única animação de entrada ao carregar a página: o título, a frase de apoio e os botões aparecem
  em sequência, em menos de 1 segundo.
- **Botões e links:** reação discreta ao passar o mouse e ao receber foco pelo teclado.
- **Demais seções:** sem animação ao rolar. O conteúdo já aparece pronto para ler.
- **Menos movimento:** se a pessoa ativou "reduzir movimento" no aparelho (`prefers-reduced-motion`),
  todas as animações são desligadas.

## Qualidade
- **Mobile first:** o CSS começa pelo celular e se adapta para tablet e desktop. Testar em 360 px, 768 px e 1280 px.
- **Acessibilidade:** HTML semântico (`header`, `nav`, `main`, `section`, `footer`), um único `h1`, textos
  alternativos nas imagens, `label` em todos os campos do formulário, foco visível (contorno Brasa) e contraste AA.
- **SEO:** `lang="pt-BR"`, title "Fornalle | Pães, biscoitos e massas para supermercados e food service",
  meta description, tags Open Graph para o link ficar bonito no LinkedIn e no WhatsApp, e títulos em ordem (h1, h2, h3).
- **Performance:** fonte do Google com `display=swap`, imagens em WebP com largura e altura definidas, sem bibliotecas.
- Tudo num arquivo só (`index.html`), abrindo com dois cliques.
