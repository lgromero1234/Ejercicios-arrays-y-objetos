// Carrito de compras con OBJETOS

let productos = [
  { nombre: "Manzanas", precio: 1000, stock: 10 },
  { nombre: "Pan", precio: 2000, stock: 5 },
  { nombre: "Leche", precio: 3000, stock: 8 }
];

let carrito = []; 

let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Ver productos\n2. Agregar al carrito\n3. Ver carrito\n4. Salir");

  if (opcion === "1") {
    console.log("Productos disponibles:");
    for (let i = 0; i < productos.length; i++) {
      console.log((i+1) + ". " + productos[i].nombre + " - $" + productos[i].precio + " (Stock: " + productos[i].stock + ")");
    }
  }

  if (opcion === "2") {
    let num = parseInt(prompt("Número del producto a comprar:")) - 1;
    let cant = parseInt(prompt("Cantidad:"));

    if (num >= 0 && num < productos.length && cant <= productos[num].stock) {
      let subtotal = cant * productos[num].precio;
      carrito.push({ nombre: productos[num].nombre, cantidad: cant, subtotal: subtotal });
      productos[num].stock -= cant;
      console.log("Producto agregado al carrito.");
    } else {
      console.log("No hay suficiente stock o número inválido.");
    }
  }

  if (opcion === "3") {
    let total = 0;
    console.log("Carrito de compras:");
    for (let i = 0; i < carrito.length; i++) {
      console.log(carrito[i].nombre + " x" + carrito[i].cantidad + " = $" + carrito[i].subtotal);
      total += carrito[i].subtotal;
    }
    console.log("TOTAL: $" + total);
  }
}
