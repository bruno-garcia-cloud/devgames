import Header from "./components/ui/Header"
import Card from "../../../primeiroProjetoReact/src/components/ui/Card"
import Button from "./components/ui/Button"
import CardImagem from "./components/ui/CardImagem"
import imgl from './assets/freefire.png'
import img3 from './assets/cod.png'
import img2 from './assets/fifa.png'

import "./App.css"

function App() {
  return (
    <section className="page">
      
      <Header
        title="Game"
        subtitle="Jogos mais populares"
      />

      {/* Cards simples */}
      <div className="container">
      



      </div>

      {/* Cards com imagem */}
      <div className="container-cardsImagem">

        <CardImagem
          imagem={imgl}
          alt="Free Fire"
          titulo="Free Fire"
          descricao="Jogo de sobrevivência"
          textoBotao="Jogar"
        />

        <CardImagem
          imagem={img3}
          alt="Call of Duty"
          titulo="Call of Duty"
          descricao="Combate intenso e realista"
          textoBotao="Jogar"
        />

        <CardImagem
          imagem={img2}
          alt="FIFA"
          titulo="FIFA"
          descricao="O melhor jogo de futebol"
          textoBotao="Jogar"
        />

      </div>

    </section>
  )
}

export default App