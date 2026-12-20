export const reviewBot = {
  title: 'Hermes: o bot de review que construímos',
  paragraphs: [
    'Na V4, construímos o **Hermes**, nosso próprio bot de review de PR. Ele lê a mudança, aponta problemas e dá uma nota de 1 a 5. É uma camada de revisão automática no nosso workflow.',
    'Já testamos o [CodeRabbit](https://www.coderabbit.ai/) e o [Greptile](https://www.greptile.com/). **Os dois são excelentes**, na nossa experiência.',
    '**Para operações pequenas**, nossa recomendação é usar CodeRabbit, Greptile ou uma solução similar. São boas opções para colocar essa camada de review para funcionar.',
    '**Na nossa escala, essas ferramentas parecem caras.** Por isso, recomendamos avaliar construir o seu próprio bot, como fizemos com o Hermes. Compare o custo da ferramenta com o de construir e manter o bot; a decisão depende do volume e da capacidade do seu time.',
  ],
};
