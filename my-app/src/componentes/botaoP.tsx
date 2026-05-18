type Props = {
  texto: string
}

function Botao({ texto }: Props) {
  return (
    <button>
      {texto}
    </button>
  )
}

export default Botao