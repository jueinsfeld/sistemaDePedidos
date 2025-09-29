import './Pedido.css';

const Pedido = ({ nome, email, telefone, endereco, produto, quantidade, produto1, quantidade1, produto2, quantidade2, produto3, quantidade3 }) => {

    return (
        <div className='pedido'>
            <div className='cabecalho-pedido'>
                <h4>Pedido Realizado</h4>
            </div>
            <div className='corpo-pedido'>
                <p><strong>Nome:</strong> {nome}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Telefone:</strong> {telefone}</p>
                <p><strong>Endereço:</strong> {endereco}</p>
            </div>
            <div className='rodape-pedido'>
                <p> {produto} - {quantidade}</p>
                <p> {produto1} - {quantidade1}</p>
                <p> {produto2} - {quantidade2}</p>
                <p> {produto3} - {quantidade3}</p>
            </div>
        </div>
    )
}

export default Pedido;