/*
  Tarea 8 · DWEC · David Iglesias Borland
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
*/

console.log("recibido.js cargado");
console.log("Ha llegado:", location.search);

// URLSearchParams separa la consulta en pares name → valor y decodifica tildes y espacios
const parametros = new URLSearchParams(location.search);

// La consulta tal cual, o «(nada)» si no ha llegado nada
const consulta = document.querySelector("#consulta");
consulta.textContent = location.search || "(nada)";

// Una fila por dato: <th> con el name y <td> con el valor.
// textContent y no innerHTML: son datos de fuera y nunca se interpretan como HTML
const tbody = document.querySelector("#datos");

for (const [campo, valor] of parametros) {
  console.log(`${campo} = ${valor}`);

  const tr = document.createElement("tr");
  const th = document.createElement("th");
  th.scope = "row";
  th.textContent = campo;

  const td = document.createElement("td");
  td.textContent = valor === "" ? "(vacío)" : valor;         // teléfono o comentarios pueden llegar vacíos

  tr.append(th, td);
  tbody.append(tr);
}

console.log("Datos recibidos:", parametros.size);

// Si no ha llegado nada, un aviso que ocupa las dos columnas
if (parametros.size === 0) {
  console.log("No ha llegado ningún dato");
  const tr = document.createElement("tr");
  const td = document.createElement("td");
  td.colSpan = 2;
  td.className = "text-center text-body-secondary";
  td.textContent = "No ha llegado ningún dato. Rellena el formulario.";

  tr.append(td);
  tbody.append(tr);
}
