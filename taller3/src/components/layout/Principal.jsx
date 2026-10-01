import ContenedorLibros from "../libros/ContenedorLibros";
import "./Principal.css";

function Principal({ titulo }) {
    return <div className="col principal">
        <div className="titulo-cont w-100">{titulo}</div>

        <ContenedorLibros />
    </div>
}

export default Principal