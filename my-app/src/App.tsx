import { useState } from 'react'
import './App.css'
import AreaJogo from './components/AreaJogo'
import BotaoAcao from './components/BotaoAcao'
import Carta from './components/Carta'
import ExemploProps from './components/ExemploProps'
import HeaderPersonalizado from './components/headerPersonalizado'
import MaoJogador from './components/MaoJogador'
import PainelControles from './components/PainelControles'
import PlacarMesa from './components/PlacarMesa'
import TituloSecao from './components/TituloSecao'
import Footer from './components/Footer'
import  playCardSound  from './components/ControlarSom'

function App() {
  const [pontosJogador, setPontosJogador] = useState(17)
  const [rodadaAtiva, setRodadaAtiva] = useState(true)
   const [saldo, setSaldo] = useState(1000);

  

  function handleComprarCarta() {
    setPontosJogador((pontosAtuais) => pontosAtuais + 1)
  }

  function handleNovaRodada() {
    setPontosJogador(12)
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
        <button type="button" onClick={() => {
          handleComprarCarta();
          playCardSound();
        }}>
          Comprar (demo)
        </button>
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
        <Carta />
        <PainelControles />
      </section>

      <ExemploProps mensagem="abcde" />
      <ExemploProps mensagem="teste" />
      <Footer />
    </main>
    
  )
}

export default App
