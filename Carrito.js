let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
let contenedor = document.getElementById('lista-carrito');
let resumen = document.getElementById('resumen-carrito');
let total = 0;

if (carrito.length === 0) {
    contenedor.innerHTML = '<p class="vacio">Tu carrito está vacío. <a href="PerfumesH.html">Ver perfumes</a></p>';
    resumen.style.display = 'none';
} else {
    carrito.forEach(function(item, index) {
        let precioNum = parseInt(item.precio.replace(/[$. ]/g, ''));
        total += precioNum;
        contenedor.innerHTML += `
            <div class="item-carrito">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div class="item-info">
                    <h3>${item.nombre}</h3>
                    <span class="item-precio">${item.precio}</span>
                    <button class="btn btn-primary btn-eliminar" onclick="eliminar(${index})">Eliminar</button>
                </div>
            </div>
        `;
    });
    document.getElementById('total').textContent = '$' + total.toLocaleString('es-CO');
}

function eliminar(index) {
    carrito.splice(index, 1);
    localStorage.setItem('carrito', JSON.stringify(carrito));
    location.reload();
}

function vaciarCarrito() {
    localStorage.removeItem('carrito');
    location.reload();
}   