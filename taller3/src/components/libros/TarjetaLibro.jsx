
function TarjetaLibro({ carrito, setCarrito, libro }) {
    const precioFormateado = libro.precio.toLocaleString('es-CL', {
        style: 'currency',
        currency: 'CLP',
    });

    function existeEnCarrito() {
        return carrito.includes(libro.id);
    }

    function agregarACarrito() {
        setCarrito(carrito => [...carrito, libro.id])
    }

    function quitarDeCarrito() {
        setCarrito(carrito => 
            carrito.filter(item => item !== libro.id)
        )
    }

    return <div className="card m-2">
        <img className="card-img-top" src={libro.img} style={{ width: "200px" }}/>
        <div className="card-body">
            <h5 className="card-title">{libro.titulo}</h5>
            <p className="card-text">{libro.autor}</p>
            <p className="card-text font-italic">{precioFormateado}</p>
            { !existeEnCarrito() ?
                <button 
                    className="btn btn-primary"
                    onClick={() => agregarACarrito()}>
                    Agregar al carrito
                </button>
             :
                <button 
                    className="btn btn-secondary"
                    onClick={() => quitarDeCarrito()}>
                    Quitar del carrito
                </button>
            }
            
        </div>
    </div>
}

export default TarjetaLibro