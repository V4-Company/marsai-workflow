export const reviewBot = {
  title: 'Hermes: the review bot we built',
  paragraphs: [
    'At V4, we built **Hermes**, our own PR review bot. It reads the change, flags problems and gives a score from 1 to 5. It is an automated review layer in our workflow.',
    'We have tested [CodeRabbit](https://www.coderabbit.ai/) and [Greptile](https://www.greptile.com/). **Both are excellent**, in our experience.',
    '**For smaller operations**, we recommend CodeRabbit, Greptile or a similar solution. They are good options for putting this review layer to work.',
    '**At our scale, these tools seem expensive.** That is why we recommend evaluating whether to build your own bot, as we did with Hermes. Compare the tool’s cost with the cost of building and maintaining the bot; the decision depends on volume and your team’s capacity.',
  ],
};
