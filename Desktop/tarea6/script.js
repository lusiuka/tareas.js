// Gestor de inventario

const productos = [
    { nombre: "Laptop", precio: 1200, stock: 5 },
    { nombre: "Mouse", precio: 25, stock: 0 },
    { nombre: "Monitor", precio: 350, stock: 3 },
    { nombre: "Teclado", precio: 80, stock: 8 }
];

// 1 filter productos con stock

const productosConStock = productos.filter(function(producto) {
    return producto.stock > 0;
    });


// 2 map - aplica el descuento

const productosConDescuento = productosConStock.map(function(producto) {
    const nuevoProducto = {
        nombre: producto.nombre,
        precio: producto.precio * 0.85,
        stock: producto.stock
    };
        return nuevoProducto;
});


// 3 reduce valor total del inventario

const valorTotalInventario = productosConDescuento.reduce(function(total, producto) {
    const subtotal = producto.precio * producto.stock;
    return total + subtotal;
}, 0);



// 4 find encontrar producto mas caro

const precioMasAlto = 0;

for (const i = 0; i < productosConDescuento.length; i++) {
    if (productosConDescuento[i].precio > precioMasAlto) {
        precioMasAlto = productosConDescuento[i].precio;
    }
}

const productoMasCaro = productosConDescuento.find(function(producto) {
    return producto.precio === precioMasAlto;
});


// 5 async await simular guardar 

function guardarInventario() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Inventario guardado correctamente");
        }, 2000);
    });
}

async function iniciarProceso() {
    console.log("Guardando inventario");

    const resultado = await guardarInventario();

    console.log(resultado);
}

iniciarProceso();