
import Banner from './components/Banner';
import Formulario from './components/Formulario';
import { useState } from 'react';
import Pedido from './components/Pedido(colaborador)';


function App() {


  const [pedidos, setPedidos] = useState([])

  const aoNovoPedidoCadastrado = (pedido) => {

    setPedidos([...pedidos, pedido])
  }

  return (
    <div className="App">
      <Banner />
      <Formulario aoPedidoCadastrado={pedido => aoNovoPedidoCadastrado(pedido)} />
        <div>
        <h2 style={{ margin: "40px", width: "90%", borderRadius: "10px 10px 10px 10px", textAlign: "center", color: "#DB6EBF", marginBottom: "20px", fontWeight: "bold", backgroundColor: "#F0F8E2", padding: "30px" }}>Pedidos Realizados</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
      {pedidos.map((pedido) => 
        <Pedido  key={pedido.nome} {...pedido} />
      )}
      </div>
    </div>
  );
}

export default App;
