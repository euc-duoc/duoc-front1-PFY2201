$(document).ready(function() {

    setTimeout(function() {
        $.ajax({
            url: 'https://dummyjson.com/c/0d0f-8201-4270-81a1',
            type: 'GET',
            dataType: 'json',
            success: function(res) {                
                for(let i in res)
                    agregarTarjetaJuego(res[i]);
                
                $("#mostrar-carrito").show();
            },
            error: function(xhr, status, error) {
                $("#error-carga").show();
            },
            complete: function() {
                $("#loading-games").hide();                
            }
        });
    }, 1000);

    function agregarTarjetaJuego(datosJuego) {
        $(".juegos-cont").append(
            $("<div>")
            .addClass("card m-3")
            .append(
                $("<img>")
                    .attr("src", datosJuego.img)
                    .addClass("card-img-top")
            )
            .append(
                $("<div>").addClass("card-body").append(
                    $("<h5>").addClass("card-title").text(datosJuego.nombre),
                    $("<p>").addClass("card-text").text(
                        datosJuego.precio.toLocaleString('es-CL', {
                            style: 'currency',
                            currency: 'CLP',
                        })
                    ),
                    $("<a>")
                        .addClass("btn btn-primary")
                        .text("Comprar")
                        .on("click", () => {
                            if(agregarJuegoACarrito(datosJuego.id))
                                alert("Juego agregado al carrito!");
                            else
                                alert("Juego ya existe en carrito!");
                        })
                )
            )
            .append(
                $("<p>").text("hola")
            )
        );
    }

    $("#mostrar-carrito").click(() => {
        let carrito = obtenerJuegosEnCarrito()

        if(carrito.length == 0)
            alert("Sin juegos");
        else
            alert(carrito);
    })
});