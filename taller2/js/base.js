let libros = [];
let carrito = [];

function agregarACarrito(id) {
    if(carrito.includes(id)) {
        alert("Libro ya incorporado al carrito.");
    }
    else {
        carrito.push(id);
        alert("Libro agregado al carrito!");
    }
}

$(document).ready(function() {
    setTimeout(function() {
        $.ajax({
            url: 'https://dummyjson.com/c/c81e-bf71-4541-a0c8',
            type: 'GET',
            dataType: 'json',
            success: function(res) {                
                for(let i in res) {
                    let libro = res[i];

                    let precioFormateado = libro.precio.toLocaleString('es-CL', {
                        style: 'currency',
                        currency: 'CLP',
                    });

                    $(".cont-tarjetas").append(`<div class="card m-2">
                        <img src="${libro.img}" style="width: 200px;" class="card-img-top">
                        <div class="card-body">
                            <h5 class="card-title">${libro.titulo}</h5>
                            <p class="card-text">${libro.autor}</p>
                            <p class="card-text font-italic">${precioFormateado}</p>
                            <a href="#" class="btn btn-primary" onclick="agregarACarrito(${libro.id})">Agregar al carrito</a>
                        </div>
                    </div>`);

                    libros = res;
                }
            },
            error: function() {
                $("#indicador-error").show(); 
            },
            complete: function() {
                $("#indicador-carga").hide();                
            }
        });
    }, 1000);

    $("#contacto-enviar").on("click", function() {
        let nombre = $("#contacto-nombre").val();
        let motivo = $("#contacto-motivo").val();

        $("#error-nombre").hide();
        $("#error-motivo").hide();
        let error = false;

        if(nombre == "") {
            $("#error-nombre").show();
            error = true;
        }

        if(motivo == "") {
            $("#error-motivo").show();
            error = true;
        }

        if(!error) {
            alert("Hemos enviado su requerimiento!");
        }
    });
});