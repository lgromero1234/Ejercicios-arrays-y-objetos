// Carrito de compras con ARRAYS

let productos = [
  ["Manzanas", 1000, 10],
  ["Pan", 2000, 5],
  ["Leche", 3000, 8]
];

let carrito = []; 

let opcion = "";

while (opcion !== "4") {
  opcion = prompt("1. Ver productos\n2. Agregar al carrito\n3. Ver carrito\n4. Salir");

  if (opcion === "1") {
    console.log("Productos disponibles:");
    for (let i = 0; i < productos.length; i++) {
      console.log((i+1) + ". " + productos[i][0] + " - $" + productos[i][1] + " (Stock: " + productos[i][2] + ")");
    }
  }

  if (opcion === "2") {
    let num = parseInt(prompt("Número del producto a comprar:")) - 1;
    let cant = parseInt(prompt("Cantidad:"));

    if (num >= 0 && num < productos.length && cant <= productos[num][2]) {
      let subtotal = cant * productos[num][1];
      carrito.push([productos[num][0], cant, subtotal]);
      productos[num][2] -= cant;
      console.log("Producto agregado al carrito.");
    } else {
      console.log("No hay suficiente stock o número inválido.");
    }
  }

  if (opcion === "3") {
    let total = 0;
    console.log("Carrito de compras:");
    for (let i = 0; i < carrito.length; i++) {
      console.log(carrito[i][0] + " x" + carrito[i][1] + " = $" + carrito[i][2]);
      total += carrito[i][2];
    }
    console.log("TOTAL: $" + total);
  }
}
