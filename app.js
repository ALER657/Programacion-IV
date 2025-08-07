// Crear un objeto productos con nombre precio y stock

const productos = [];

const btnAgregar = document.getElementById("agregar");
const tabla = document.getElementById("tabla").querySelector("tbody");

btnAgregar.addEventListener("click" , () => {
    const nombre = document.getElementById("nombre").value.trim();
    const precio = parseFloat(document.getElementById("precio").value);
    const stock = parseInt(document.getElementById("stock").value);

    if (nombre === "" || !precio || !stock) {
        alert("Debe completar toda la información correctamente.");
        return;
    }

    productos.push({nombre, precio, stock});

    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${nombre}</td><td>${precio.toFixed(2)}</td><td>${stock}</td>`
    tabla.appendChild(tr);

    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";
})