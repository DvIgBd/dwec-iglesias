/*
  Tarea 8 · DWEC · David Iglesias Borland
  Formulario de inscripción: validación con JavaScript, eventos de los campos y resumen con FormData.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Borde rojo en el campo y el mensaje en su .invalid-feedback
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

// Lo contrario: quita el borde rojo y vacía y oculta el mensaje
function quitarError(campo) {
  if (campo.type === "radio") {
    // En los radio el error es de todo el grupo (mismo name)
    form.querySelectorAll(`[name="${campo.name}"]`).forEach(radio => {
      radio.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = "";
  aviso.classList.remove("d-block");
}


// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// Texto de cada campo obligatorio cuando está vacío. Clave = name (o id si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo.",
  email2: "Escribe de nuevo tu correo.",                     // sin name: va por su id
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Selecciona una modalidad.",
  taller: "Selecciona un taller.",                           // el name del grupo de radios
  condiciones: "Acepta las condiciones."
};

// Mira qué regla falla en validity y devuelve su mensaje
function mensajeDe(campo) {
  if (campo.validity.valueMissing) {                         // required y vacío
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (campo.validity.typeMismatch) {                         // correo mal escrito
    return "Escribe un correo válido: nombre@dominio.es.";
  }
  if (campo.validity.tooShort) {                             // menos de minlength
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (campo.validity.patternMismatch || campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return campo.title;                                      // pattern o fecha fuera de min/max
  }
  if (campo.validity.customError) {                          // el de setCustomValidity()
    return campo.validationMessage;
  }
  return "Revisa este campo.";                               // cualquier otro caso
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();                                        // que no se envíe todavía
  console.log("Submit: compruebo los campos");

  comprobarCorreos();                                        // antes de validar, el error propio de los correos

  // Con una flecha, this es window: el formulario es e.target
  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerFallo = null;

  campos.forEach(campo => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      console.log(`Error en ${campo.name || campo.id}: ${mensajeDe(campo)}`);
      if (primerFallo === null) {
        primerFallo = campo;                                 // me apunto el primero que falla
      }
    }
  });

  if (primerFallo !== null) {
    console.log("Hay errores: no se envía");
    primerFallo.focus();                                     // el foco va al primer error
    return;
  }

  console.log("Todo correcto: se envía por GET a recibido.html");
  e.target.submit();                                         // no vuelve a lanzar el evento submit
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

// Error propio si los correos no coinciden; setCustomValidity("") lo quita
function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    console.log("Los correos no coinciden");
  } else {
    email2.setCustomValidity("");
  }
}

// Al escribir en cualquiera de los dos correos, enseño o quito el error del segundo
const revisarCorreos = () => {
  comprobarCorreos();
  if (email2.checkValidity()) {
    quitarError(email2);
  } else if (email2.validity.customError) {
    mostrarError(email2, mensajeDe(email2));
  }
};

email.addEventListener("input", revisarCorreos);             // también al corregir el primero
email2.addEventListener("input", revisarCorreos);

// Contador de caracteres de la textarea
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");

comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
  console.log("Caracteres:", comentarios.value.length);
});

// Valor del range en su <output>
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");

nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
  console.log("Nivel:", nivel.value);
});

// El error desaparece en cuanto el campo se corrige
form.querySelectorAll("input, select, textarea").forEach(campo => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity() && campo.classList.contains("is-invalid")) {   // solo si tenía error
      quitarError(campo);
      console.log(`Corregido: ${campo.name || campo.id}`);
    }
  });
});

// «Borrar»: fuera los errores y el contador, el nivel y el resumen vuelven al inicio
form.addEventListener("reset", () => {
  form.querySelectorAll("input, select, textarea").forEach(campo => {
    quitarError(campo);
  });
  email2.setCustomValidity("");                              // si no, el error de los correos se queda
  contador.textContent = 0;
  valorNivel.textContent = 5;
  resumen.textContent = "";
  avisoResumen.textContent = "";
  console.log("Formulario borrado");
});


// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

const verResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const resumen = document.querySelector("#resumen");

// Lo que el formulario enviaría ahora mismo: un <li> por cada par name → valor
verResumen.addEventListener("click", () => {
  const datos = new FormData(form);                          // solo los campos con name
  resumen.textContent = "";                                  // borro el resumen anterior
  let total = 0;

  for (const [campo, valor] of datos) {
    const item = document.createElement("li");
    item.className = "list-group-item d-flex justify-content-between";

    const nombre = document.createElement("strong");
    nombre.textContent = campo;
    const texto = document.createElement("span");
    texto.textContent = valor === "" ? "(vacío)" : valor;

    item.append(nombre, texto);
    resumen.append(item);
    total++;
  }

  avisoResumen.textContent = `${total} datos. «Repite el correo» no sale porque no tiene name; ` + "el taller y las condiciones solo salen si están marcados.";
  console.log("Resumen con FormData:", total, "datos");
});
