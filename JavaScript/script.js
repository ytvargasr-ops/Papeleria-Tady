console.log("¡Bienvenidos a Papelería Tady!");

const buscador = document.getElementById("buscador");
const productos = document.querySelectorAll(".producto");

function buscarProductos() {
    const texto = buscador.value.toLowerCase();

    productos.forEach(function(producto) {
        const nombre = producto.querySelector("h3").textContent.toLowerCase();

        if (nombre.includes(texto)) {
            producto.style.display = "block";
        } else {
            producto.style.display = "none";
        }
    });
}

buscador.addEventListener("input", buscarProductos);

let carrito = [];
let total = 0;

const contadorCarrito = document.getElementById("contador-carrito");
const listaCarrito = document.getElementById("productos-carrito");
const totalCarrito = document.getElementById("total-carrito");

const botonesCarrito = document.querySelectorAll(".producto button");

botonesCarrito.forEach(function(boton) {
    boton.addEventListener("click", function() {

        const producto = boton.closest(".producto");
        const nombre = producto.querySelector("h3").textContent;
        const precioTexto = producto.querySelector(".precio").textContent;

        const precio = Number(
            precioTexto.replace("$", "").replace(/\./g, "").trim()
        );

        carrito.push({
            nombre: nombre,
            precio: precio
        });

        total = total + precio;

        mostrarCarrito();

        alert("¡Producto agregado al carrito!");
    });
});


function mostrarCarrito() {
    listaCarrito.innerHTML = "";

    carrito.forEach(function(producto, indice) {
        const elemento = document.createElement("li");

        elemento.textContent = producto.nombre + " - $" +
            producto.precio.toLocaleString("es-CO");

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", function() {
            total = total - producto.precio;

            carrito.splice(indice, 1);

            mostrarCarrito();
        });

        elemento.appendChild(botonEliminar);
        listaCarrito.appendChild(elemento);
    });

    contadorCarrito.textContent = carrito.length;
    totalCarrito.textContent = total.toLocaleString("es-CO");
}


const formularioPedido = document.getElementById("formulario-pedido");
const mensajePedido = document.getElementById("mensaje-pedido");

formularioPedido.addEventListener("submit", function(event) {
    console.log("El formulario está funcionando");

    event.preventDefault();

    if (carrito.length === 0) {
        mensajePedido.textContent = "Primero debes agregar productos al carrito.";
        return;
    }

    const nombre = document.getElementById("nombre-cliente").value.trim();
    const correo = document.getElementById("correo-cliente").value.trim();
    const direccion = document.getElementById("dirección-cliente").value.trim();

    if (nombre === "" || correo === "" || direccion === "") {
        mensajePedido.textContent = "Por favor, completa todos los campos.";
        return;
    }
    mensajePedido.textContent =
        "¡Gracias, " + nombre + "! Tu pedido fue registrado correctamente. Total: $" +
        total.toLocaleString("es-CO");

    formularioPedido.reset();

});
