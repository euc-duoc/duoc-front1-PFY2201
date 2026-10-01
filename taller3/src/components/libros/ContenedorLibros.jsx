import { useEffect, useState } from "react";
import "./ContenedorLibros.css";
import Cargando from "../Cargando.jsx";
import TarjetaLibro from "./TarjetaLibro.jsx";

function ContenedorJuegos() {
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [libros, setLibros] = useState([]);
    const [carrito, setCarrito] = useState([]);

    console.log(carrito)

    useEffect(() => {
        const obtenerLibros = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 1000))
                const response = await fetch("https://dummyjson.com/c/0ca1-f66c-42d1-be14")

                if (!response.ok)
                    throw new Error(response.statusText)

                const data = await response.json()
                setLibros(data)
            } 
            catch (e) {
                setError(e.message)
            } 
            finally {
                setCargando(false)
            }
        }

        obtenerLibros()
    }, [])

    return <div className="cont-tarjetas w-100">
        {cargando ?
            <Cargando />
         : 
            error != "" ?
                <div style={{ color: "red", fontWeight: "bold" }}>No se pudieron cargar los libros: {error}</div>
               :
                libros.map(libro => 
                    <TarjetaLibro
                        key={libro.id}
                        carrito={carrito}
                        setCarrito={setCarrito}
                        libro={libro}
                    />
                )
        }
    </div>
}

export default ContenedorJuegos