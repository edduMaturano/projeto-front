import cardSound from "../assets/cardSound.wav";

export const playCardSound = () => {
  const audio = new Audio(cardSound);
  audio.play();
};
export default playCardSound;