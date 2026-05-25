import type { HeaderProps } from "../types/components/HeaderProps";

function HeaderPersonalizado({ saldo }: HeaderProps) {
  return (
    <header className="header-personalizado">
      <h1>React + Blackjack (21)</h1>
      <nav>
       
      </nav>
      <div className="saldo">
        Saldo Atual: R$ {saldo}
      </div>
    </header>
  )
}

export default HeaderPersonalizado
