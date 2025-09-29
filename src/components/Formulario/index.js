import CampoTexto from "../CampoTexto";
import ListaSuspensa from "../ListaSuspensa/index.js";
import Botao from "../Botao";
import { useState } from "react";
import './Formulario.css'

const Formulario = (props) => {

    const produtos = [
        
        'Mini pizza (queijo e tomate)',
        'Mini pizza (queijo e calabresa)',
        'Mini pastel',
        'Patel médio',
        'Pastel grande',
        'Sanduíchinho (pãozinho de hamburguer, alface, tomate, queijo e presunto)',
        'Cupcake (baunilha)',
        'Cupcake (baunilha com cobertura)',
        'Cupcake (chocolate)',
        'Cupcake (chocolate com cobertura)',
        'Brigadeiro (chocolate)',
        'Brigadeiro (leite condensado)',
        'Bolo de chocolate (fatia)'
    ]

    const quantidades = [
         '10', '20', '30', '40', '50', '60', '70', '80', '90', '100', '150', '200' 
    ]

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [endereco, setEndereco] = useState('')
    const [produto, setProduto] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [produto1, setProduto1] = useState('')
    const [quantidade1, setQuantidade1] = useState('')
    const [produto2, setProduto2] = useState('')
    const [quantidade2, setQuantidade2] = useState('')
    const [produto3, setProduto3] = useState('')
    const [quantidade3, setQuantidade3] = useState('')


    const aoSalvar = (evento) => {
        evento.preventDefault()
        props.aoPedidoCadastrado({
            nome,
            email,
            telefone,
            endereco,
            produto,
            quantidade,
            produto1,
            quantidade1,
            produto2,
            quantidade2,
            produto3,
            quantidade3
        })
        setNome('')
        setEmail('')
        setTelefone('')
        setEndereco('')
        setProduto('')
        setQuantidade('')
        setProduto1('')
        setQuantidade1('')
        setProduto2('')
        setQuantidade2('')
        setProduto3('')
        setQuantidade3('')  
    }   

    return (
    <section className ="formulario">
        <form onSubmit={aoSalvar}>  
            <h2>Preencha os dados para cadastro e orçamento</h2>
            <CampoTexto 
                obrigatorio={true} 
                label="Nome" 
                placeholder="Digite seu nome" 
                valor={nome}
                aoAlterado={valor => setNome(valor)}
            />
            <CampoTexto 
                obrigatorio={true} 
                label="Email" 
                placeholder="Digite seu email"
                valor={email}
                aoAlterado={valor => setEmail(valor)}
            />
            <CampoTexto 
                obrigatorio={true} 
                label="Telefone" 
                placeholder="Digite seu telefone" 
                valor={telefone}
                aoAlterado={valor => setTelefone(valor)}
            />
            <CampoTexto 
                label="Endereço" 
                placeholder="Digite seu endereço" 
                valor={endereco}
                aoAlterado={valor => setEndereco(valor)}
            />
          
            <div className="linha-produto">
                <ListaSuspensa 
                    obrigatorio={true} 
                    label="Produto" 
                    itens={produtos}
                    valor={produto}
                    aoAlterado={valor => setProduto(valor)}
                />
                <ListaSuspensa 
                    obrigatorio={true} 
                    label="Quantidade" 
                    itens={quantidades}
                    valor={quantidade}
                    aoAlterado={valor => setQuantidade(valor)}
                />
            </div>
            <div className="linha-produto">
                <ListaSuspensa 
                    label="Produto" 
                    itens={produtos}
                    valor={produto1}
                    aoAlterado={valor => setProduto1(valor)}
                />
                <ListaSuspensa 
                    label="Quantidade" 
                    itens={quantidades}
                    valor={quantidade1}
                    aoAlterado={valor => setQuantidade1(valor)}
                />
            </div>
            <div className="linha-produto">
                <ListaSuspensa 
                    label="Produto" 
                    itens={produtos}
                    valor={produto2}
                    aoAlterado={valor => setProduto2(valor)}
                />
                <ListaSuspensa 
                    label="Quantidade" 
                    itens={quantidades}
                    valor={quantidade2}
                    aoAlterado={valor => setQuantidade2(valor)}
                />
            </div>
            <div className="linha-produto">
                <ListaSuspensa 
                    label="Produto" 
                    itens={produtos}
                    valor={produto3}
                    aoAlterado={valor => setProduto3(valor)}
                />
                <ListaSuspensa 
                    label="Quantidade" 
                    itens={quantidades}
                    valor={quantidade3}
                    aoAlterado={valor => setQuantidade3(valor)}
                />
            </div>

            <Botao>
                Criar pedido
            </Botao>

        </form>
    </section>
    )
}

export default Formulario;