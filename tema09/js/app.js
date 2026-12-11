/*
  Tarea 9 · DWEC · David Iglesias Borland
  Laboratorio de eventos: formas de enganchar un evento, teclado, captura y burbujeo,
  delegación, expresiones regulares y cookies.
*/

console.log("app.js cargado");


// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Escribe una línea en el registro del ejercicio 1 y la deja también en la consola
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: la llama el atributo onclick del botón #btnAtributo en el HTML
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

// Forma 2: la propiedad .onclick asignada dos veces.
// Solo sale una línea, la del segundo manejador: la propiedad guarda una única función
// y la segunda asignación sobrescribe a la primera.
document.querySelector("#btnPropiedad").onclick = (e) => {
  anotar1("propiedad .onclick", "primer manejador");
};

document.querySelector("#btnPropiedad").onclick = (e) => {
  anotar1("propiedad .onclick", "segundo manejador");
};

// Forma 3: addEventListener dos veces.
// Salen las dos líneas: addEventListener no sustituye, va añadiendo manejadores a una lista
// y, al hacer clic, se ejecutan todos en el orden en que se engancharon.
document.querySelector("#btnListener").addEventListener("click", (e) => {
  anotar1("addEventListener", "primer manejador");
});

document.querySelector("#btnListener").addEventListener("click", (e) => {
  anotar1("addEventListener", "segundo manejador");
});

// Botón que solo responde al primer clic ({ once: true } quita el manejador después de usarlo).
// Se usa e.currentTarget y no e.target porque e.target es el elemento exacto que se pulsa
// (el icono, si pulsas encima), mientras que e.currentTarget es siempre el botón que tiene el manejador.
document.querySelector("#btnUnaVez").addEventListener("click", (e) => {
  console.log("target:", e.target);
  console.log("currentTarget:", e.currentTarget);
  anotar1("once", "solo responde al primer clic");
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

// Vacía el registro del ejercicio 1 (también la usa el atajo Esc del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
  console.log("Ejercicio 1 · registro limpio");
}

// El enlace «Limpiar el registro» vacía el registro
document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
});


// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");
const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

// Enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

// Muestra e.key y e.code de cada tecla y enciende Mayús, Ctrl y Alt si están pulsadas
teclas.addEventListener("keydown", (e) => {
  console.log(`Ejercicio 2 · key: ${e.key} | code: ${e.code}`);

  tecla.textContent = e.key;
  codigo.textContent = e.code;

  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
});

// La casilla del código postal solo deja escribir cifras.
// Las teclas especiales (Backspace, Tab, flechas...) tienen nombres largos y los atajos con Ctrl
// no se bloquean, así que siguen funcionando.
document.querySelector("#soloCifras").addEventListener("keydown", (e) => {
  const aviso = document.querySelector("#aviso2");

  if (e.key.length === 1 && !/[0-9]/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();
    aviso.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log(`Ejercicio 2 · bloqueada la tecla «${e.key}»`);
  } else {
    aviso.textContent = "";
  }
});

// Atajo para toda la página: Esc limpia los registros 1 y 3, la casilla y las etiquetas del teclado
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    limpiarRegistro1();
    registro3.textContent = "";
    teclas.value = "";
    tecla.textContent = "–";
    codigo.textContent = "–";
    marcar(mayus, false);
    marcar(ctrl, false);
    marcar(alt, false);
    console.log("Ejercicio 2 · Esc: registros limpios");
  }
});


// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El mismo objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

// Dos manejadores en cada caja: uno en la fase de captura (true) y otro en la de burbujeo
document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  // Captura: de fuera hacia dentro. Solo anota si el interruptor está activado
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) {
      anotar3(e, "captura");
    }
  }, true);

  // Burbujeo: de dentro hacia fuera. En «medio» puede parar la propagación
  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
    }
  });
});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

// Crea «cantidad» elementos de la etiqueta indicada, con las clases indicadas, y los devuelve en un array
function crearSelector(selector, cantidad, ...clases) {
  const elementos = [];
  for (let i = 0; i < cantidad; i++) {
    const elemento = document.createElement(selector);
    elemento.classList.add(...clases);
    elementos.push(elemento);
  }

  return elementos;
}

// Crea un <li> como los del HTML (texto + botón de borrar) y lo añade a la lista.
// No lleva addEventListener: de los clics se encarga el manejador de la lista (delegación).
function crearIdea(texto) {
  const li = crearSelector("li", 1, "list-group-item", "d-flex", "align-items-center", "gap-2")[0];

  const span = crearSelector("span", 1, "flex-grow-1")[0];
  span.textContent = texto;

  const button = crearSelector("button", 1, "btn-close")[0];
  button.type = "button";
  button.setAttribute("aria-label", "Borrar");

  li.append(span, button);
  ideas.append(li);
}

// Al enviar el formulario: si la idea está vacía, marca el error; si no, la añade a la lista
document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = idea.value.trim();

  if (texto === "") {
    idea.classList.add("is-invalid");
    console.log("Ejercicio 4 · idea vacía: no se añade");
    return;
  }

  idea.classList.remove("is-invalid");
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
  console.log(`Ejercicio 4 · idea añadida: ${texto}`);
});

// Al volver a escribir en la casilla, se quita la marca de error
idea.addEventListener("input", () => {
  idea.classList.remove("is-invalid");
});

// Delegación: un único manejador en la lista para todas las ideas, también las que se añadan después.
// El clic sube por burbujeo hasta el <ul> y closest("li") dice qué idea se ha pulsado.
ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");

  if (li === null) {
    return;
  }

  if (e.target.classList.contains("btn-close")) {
    li.remove();
    console.log(`Ejercicio 4 · idea borrada: ${li.textContent.trim()}`);
  } else {
    li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary");
    console.log(`Ejercicio 4 · idea tachada/destachada: ${li.textContent.trim()}`);
  }

  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// Una expresión por campo (la clave es el id del campo). ^ y $: tienen que cubrir el texto entero
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,                                     // ocho cifras y una letra
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,                  // provincia de 01 a 52 y tres cifras
  telefono: /^[6789][0-9]{8}$/,                                // 6, 7, 8 o 9 y ocho cifras más
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,          // cuatro cifras, espacio opcional y tres consonantes
  correo: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i           // nombre@dominio.terminación
};

// Delegación: un solo manejador de input en el formulario comprueba el campo en el que se escribe
document.querySelector("#comprobador").addEventListener("input", (e) => {
  const regla = REGLAS[e.target.id];
  const valor = e.target.value.trim();

  document.querySelector("#patron").textContent = String(regla);

  if (valor === "") {
    e.target.classList.remove("is-valid", "is-invalid");
    return;
  }

  const correcto = regla.test(valor);
  e.target.classList.toggle("is-valid", correcto);
  e.target.classList.toggle("is-invalid", !correcto);
  console.log(`Ejercicio 5 · ${e.target.id}: «${valor}» → ${correcto ? "correcto" : "incorrecto"}`);
});

// Cambia todos los teléfonos del texto por asteriscos y cuenta cuántos había.
// Sin la g, match() y replace() solo trabajan con el primer teléfono que encuentran.
document.querySelector("#ocultar").addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;
  const patron = /[6789][0-9]{8}/g;

  const encontrados = texto.match(patron);
  const total = encontrados === null ? 0 : encontrados.length;

  document.querySelector("#resultado5").textContent = texto.replace(patron, "*********");
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log(`Ejercicio 5 · teléfonos encontrados: ${total}`, encontrados);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Crea o cambia una cookie que dura 30 días (las demás siguen ahí)
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// Devuelve el valor decodificado de una cookie, o null si no existe.
// Usa slice y no split("=") para no perder lo que haya detrás de un segundo "="
function leerCookie(nombre) {
  const trozo = document.cookie.split("; ").find((c) => c.startsWith(`${nombre}=`));

  if (trozo === undefined) {
    return null;
  }

  return decodeURIComponent(trozo.slice(nombre.length + 1));
}

// Borra una cookie: la reescribe vacía, caducada (max-age=0) y con el mismo path
function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
  console.log(`Ejercicio 6 · cookie borrada: ${nombre}`);
}

// Pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

// Lee las cookies y aplica lo guardado: tema, formulario, saludo y contenido de document.cookie
function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  let tema = leerCookie("tema");
  if (tema === null) {
    tema = "claro";
  }

  aplicarTema(tema);
  document.querySelector(tema === "oscuro" ? "#temaOscuro" : "#temaClaro").checked = true;

  nombre6.value = nombre === null ? "" : nombre;

  document.querySelector("#saludo").textContent = nombre === null
    ? "No hay preferencias guardadas."
    : `Hola, ${nombre}. Tu tema es el ${tema}.`;

  document.querySelector("#verCookies").textContent = document.cookie === "" ? "(vacío)" : document.cookie;
  console.log(`Ejercicio 6 · cookies: ${document.cookie === "" ? "(vacío)" : document.cookie}`);
}

// Al guardar: si el nombre está vacío, marca el error; si no, guarda las dos cookies y las aplica
formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = nombre6.value.trim();
  if (nombre === "") {
    nombre6.classList.add("is-invalid");
    console.log("Ejercicio 6 · nombre vacío: no se guarda nada");
    return;
  }

  nombre6.classList.remove("is-invalid");
  const tema = document.querySelector("[name='tema']:checked").value;

  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  mostrarPreferencias();
});

// Al volver a escribir el nombre, se quita la marca de error
nombre6.addEventListener("input", () => {
  nombre6.classList.remove("is-invalid");
});

// Borra las dos cookies, vacía el formulario y vuelve a mostrar las preferencias (ya sin nada)
document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();
});

// Al cargar la página: aplica lo que haya guardado de la otra vez
mostrarPreferencias();
