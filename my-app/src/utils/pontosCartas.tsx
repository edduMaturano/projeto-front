export const calcularValorCarta = (valor: string) => {

  if (valor === "A") return 11;

  if (["K", "Q", "J"].includes(valor)) return 10;

  return Number(valor);
};