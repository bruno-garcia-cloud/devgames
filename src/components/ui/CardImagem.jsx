import Button from "./Button"
import './CardImagem.css'

function CardImagem(props){
    return(
        <div className="card">
            <img src={props.imagem} alt={props.alt} className="img"/>
            <div className="content">
                <h2 className="title"> {props.titulo} </h2>
                <p className="description">
                    {props.descricao}   
                </p>
                <Button texto={props.textoBotao}/>
            </div>
        </div>
    )
}

export default CardImagem
