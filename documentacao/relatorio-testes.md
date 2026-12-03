# Relatório de testes do site Fornalle (v6)

Data: 03/12/2026. Antes das correções, a versão anterior foi guardada na pasta `backup-v6/`.

## O que foi testado

| Área | Como | Resultado |
|---|---|---|
| Erros de JavaScript e console | 3 páginas, 7 larguras (320 a 1440 px) | Nenhum erro |
| Rolagem lateral e elementos vazando | 3 páginas, 7 larguras | Nenhum |
| Links, âncoras e arquivos (PDFs, páginas) | Todos os links das 3 páginas | Nenhum quebrado; links externos com `noopener` |
| Catálogo | As 60 combinações de filtros | Contagem e aviso de "nenhum item" sempre certos |
| Rastreio de lote | 13 códigos: vazio, minúsculas, espaços, letra errada, 29/02, mês 13, futuro, hoje, mais de 2 anos, válidos | 2 erros encontrados (abaixo) |
| Simulador | 0, negativo, vazio, decimal, mínimo, máximo, acima do máximo, exportação de pão | 1 erro encontrado (abaixo) |
| Formulário de orçamento | Vazio, e-mail inválido, e-mail com espaços, envio, "Fazer outro pedido" | OK: foco vai ao primeiro erro e à confirmação |
| Fotos ampliadas | Abrir, fechar com Esc, retorno do foco | OK |
| Mapa, embarque no porto, WhatsApp | Destaque, repetir animação, link | OK |
| Painel | Todos os filtros, indicadores, dica do mouse, download do CSV | OK, sem NaN; CSV com 97 linhas |
| Idiomas | PT → EN → ES → PT, conteúdo dinâmico, idioma lembrado ao recarregar | OK; ida e volta devolve o texto idêntico |
| Acessibilidade automática (axe, WCAG 2.1 AA) | 3 páginas, 3 idiomas, celular e desktop | Problemas encontrados e corrigidos (abaixo) |
| Teclado | Tab em todos os elementos das 3 páginas | 1 problema corrigido (abaixo) |
| Reduzir movimento | Animações, farinha, porto, troca de idioma | OK |
| HTML e CSS | html-validate e csstree-validator | 1 erro de CSS e 3 de HTML corrigidos |
| SEO e Open Graph | Título, descrição, h1, ordem dos títulos, alt, OG | Melhorado (abaixo) |
| Desempenho | Tempo de carga, tempo de script, deslocamento de layout (CLS) | index carrega em ~150 ms (sem fotos), script 21 ms, CLS 0 |

## O que estava errado e foi corrigido

1. **Lote com espaço colado** (ex.: " FN-261128-A "): o campo cortava o código e dava erro. Agora aceita e limpa os espaços.
2. **Lote de hoje** aparecia como "ainda não foi produzido". Agora a comparação é só pelo dia, e o lote de hoje mostra "ainda está na fábrica".
3. **Simulador com o campo vazio**: a barra deslizante pulava para o meio (30.100 kg). Agora só se move com um número válido, e ao sair do campo o número é corrigido para a faixa de 100 a 60.000 kg.
4. **Contraste do embarque**: as etapas ainda não feitas ficavam com opacidade 45% (contraste 1,9:1). Agora usam a cor de texto suave (cerca de 5,5:1).
5. **Botões PT/EN/ES e logos**: o nome lido pelo leitor de tela não começava pelo texto visível. Agora "PT Português", e "Fornalle, voltar ao início" inclui o texto visível.
6. **Seletor de idioma** estava com `role="group"` direto num item de lista (inválido). Agora o grupo fica dentro do item.
7. **Botão do WhatsApp** fora de qualquer região da página. Agora está num `<aside>`. A mensagem pronta também passou a mudar com o idioma.
8. **Áreas que rolam para o lado** (calendário no celular e blocos de código do painel e dos bastidores) não recebiam foco do teclado. Agora recebem.
9. **"Para quem" no teclado**: o cartão focado podia ficar fora da tela, porque a faixa anda sozinha. Com o foco do teclado, a faixa para e vira rolagem normal.
10. **Dica do painel** tinha `role="tooltip"` sem conteúdo acessível. Agora é só visual, e a tabela traz os mesmos dados.
11. **CSS inválido**: `r: 6` no mapa virou `r: 6px`.
12. **HTML**: imagem do visor com `src` vazio, título do lote vazio e telefone que podia quebrar no meio.
13. **SEO**: descrições encurtadas para menos de 160 caracteres, `twitter:card` e dados estruturados (schema.org) no index, e Open Graph no painel e nos bastidores.
14. **Traduções**: "Menu" em espanhol virou "Menú", e foram traduzidos os textos novos.

## O que ficou como está (de propósito)

- Os formulários de filtro do catálogo, do simulador e do painel não têm botão "enviar", porque atualizam na hora.
- O `role="list"` em listas sem marcador foi mantido para o Safari continuar lendo como lista.
- A palavra "Fornalle" gigante no rodapé tem contraste baixo, mas é decorativa e escondida do leitor de tela.
- Os textos pequenos dentro da cena do porto ficam bem pequenos no celular; a cena é decorativa e as etapas estão escritas ao lado.
- Ainda não há `canonical` nem `og:url`, porque o site não tem endereço. Quando for publicado (por exemplo no GitHub Pages), é só adicionar.
- As fotos vêm do Unsplash; o peso delas não entrou na medição de desempenho.
