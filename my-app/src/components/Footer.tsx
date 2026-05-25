function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>Cassino UniFill</h2>

          <p>
            Um lugar para se divertir com seu dinheiro e ganhar
            prêmios incríveis! Venha jogar e se divertir conosco!
          </p>
        </div>

        <div className="footer-section">
          <h3>Links</h3>

          <ul>
            <li>
              <a href="https://github.com/edduMaturano">
                GitHub
              </a>
            </li>

            <li>
              <a href="https://github.com/edduMaturano/atividade-de-front-end">
                GitHub do Projeto
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contato</h3>

          <p>Email: edduardomaturano@edu.unifil.br</p>
          <p>Telefone: (43) 99917-0220</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Cassino UniFill - Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}

export default Footer;