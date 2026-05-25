const naipes = ["♠", "♥", "♦", "♣"];

const valores = [
  "A", "2", "3", "4", "5",
  "6", "7", "8", "9", "10",
  "J", "Q", "K"
];

export const criarBaralho = () => {

  const baralho = [];

  for (let naipe of naipes) {

    for (let valor of valores) {

      baralho.push({
        valor,
        naipe
      });

    }
  }

  return baralho;
};