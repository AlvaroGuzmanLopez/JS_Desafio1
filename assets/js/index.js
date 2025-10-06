let precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

// Seleccionar elementos del DOM
const cantidadElement = document.querySelector('.cantidad');
const totalElement = document.querySelector('.valor-total');
const masElement = document.querySelector('#mas');
const menosElement = document.querySelector('#menos');

// Evento para aumentar la cantidad
masElement.addEventListener('click', function() {
    let cantidad = Number(cantidadElement.innerHTML);
    cantidad = cantidad + 1;
    cantidadElement.innerHTML = cantidad;
    totalElement.innerHTML = cantidad * precio;
});

// Evento para disminuir la cantidad
menosElement.addEventListener('click', function() {
    let cantidad = Number(cantidadElement.innerHTML);
    cantidad = cantidad - 1;
    cantidadElement.innerHTML = cantidad;
    totalElement.innerHTML = cantidad * precio;
});