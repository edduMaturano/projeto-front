import { useState } from 'react'
import './App.css'
import AreaJogo from './components/AreaJogo'
import BotaoAcao from './components/BotaoAcao'
import ExemploProps from './components/ExemploProps'
import HeaderPersonalizado from './components/headerPersonalizado'
import MaoJogador from './components/MaoJogador'
import PainelControles from './components/PainelControles'
import PlacarMesa from './components/PlacarMesa'
import TituloSecao from './components/TituloSecao'
import Footer from './components/Footer'
import  playCardSound  from './components/ControlarSom'
import { criarBaralho } from "./utils/deck";
import type { Carta } from "./types/CartasProps";
import { calcularValorCarta } from "./utils/pontosCartas";

function App() {
  const [pontosJogador, setPontosJogador] = useState(17)
  const [rodadaAtiva, setRodadaAtiva] = useState(true)
  const [saldo] = useState(1000);

  const [cartas, setCartas] = useState<Carta[]>([]);

  const comprarCarta = () => {
  
    playCardSound();
    const baralho = criarBaralho();

    const cartaAleatoria =
      baralho[Math.floor(Math.random() * baralho.length)];

    setCartas([...cartas, cartaAleatoria]);

    const pontosCarta =
    calcularValorCarta(cartaAleatoria.valor);

  setPontosJogador(
    pontosJogador + pontosCarta
    );
  };

  

  function handleComprarCarta() {
    setPontosJogador((pontosAtuais) => pontosAtuais + 1)
  }

  function handleNovaRodada() {
    setCartas([]);
    setPontosJogador(0)
    setRodadaAtiva(true)
  }

  return (
    <main className="app-aula">
      <HeaderPersonalizado saldo={saldo} />

      <TituloSecao />
      <PlacarMesa maoJogador={pontosJogador} maoDealer={15} />
      <AreaJogo />
      <MaoJogador />
      

      <section className="bloco-demo">
        <h3>Controles</h3>
        <p>Pontos do jogador: {pontosJogador}</p>
       <h3>Controles</h3>

  <p>Pontos do jogador: {pontosJogador}</p>

  <div>

    <button onClick={comprarCarta}>
      Comprar Carta
    </button>

    {cartas.map((carta, index) => (

      <div key={index}>
        {carta.valor} {carta.naipe}
      </div>

    ))}
     </div>
     
        <button type="button" onClick={handleNovaRodada}>
          Reiniciar rodada
        </button>
        <button type="button" onClick={() => setRodadaAtiva((estadoAtual) => !estadoAtual)}>
          Alternar status
     
        </button>
      
        <p>{rodadaAtiva ? 'Rodada ativa' : 'Rodada encerrada'}</p>
      </section>

      <section className="bloco-componentes">
        <h3>Componentes basicos extras</h3>
        <BotaoAcao />
        <PainelControles />
      </section>

      <ExemploProps mensagem="abcde" />
      <ExemploProps mensagem="teste" />
      <Footer />
    </main>
    
  )
}

export default App
