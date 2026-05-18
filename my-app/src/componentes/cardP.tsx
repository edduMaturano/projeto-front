type Props = {
  titulo: string
  descricao: string
}

function Card({ titulo, descricao }: Props) {
  return (
    <div>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </div>
  )
}

export default Card