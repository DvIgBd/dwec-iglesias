/*
  Tarea 8 · DWEC · David Iglesias Borland
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");


// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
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

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo.",
  email2: "Escribe de nuevo tu correo.",
  nacimiento: "Indica tu fecha de nacimiento.",
  modalidad: "Selecciona una modalidad.",
  taller: "Selecciona un taller.",
  condiciones: "Acepta las condiciones."

  // TODO: email, email2, nacimiento, modalidad, taller y condiciones
};

function mensajeDe(campo) {
  if (campo.validity.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id];
  }
  if (campo.validity.typeMismatch) {
    return "Escribe un correo válido: nombre@dominio.es.";
  }
  if (campo.validity.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (campo.validity.patternMismatch ||campo.validity.rangeUnderflow || campo.validity.rangeOverflow) {
    return campo.title;
  }
  if (campo.validity.customError) {
    return campo.validationMessage;
  }
  return "Revisa este campo.";
}


// ============================================================
// Ejercicio 4 · La validación al enviar
// Hasta que llegues a este ejercicio, deja la función vacía: el formulario se enviará solo
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Submit: compruebo los campos");

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerFallo = null;

  campos.forEach(campo => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      console.log(`Error en ${campo.name || campo.id}: ${mensajeDe(campo)}`);
      if (primerFallo === null) {
        primerFallo = campo;
      }
    }
  });

  if (primerFallo !== null) {
    console.log("Hay errores: no se envía");
    primerFallo.focus();
    return;
  }

  console.log("Todo correcto: se envía por GET a recibido.html");
  e.target.submit();
});


// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");

function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
    console.log("Los correos no coinciden");
  } else {
    email2.setCustomValidity("");
  }
}

const revisarCorreos = () => {
  comprobarCorreos();
  if (email2.checkValidity()) {
    quitarError(email2);
  } else if (email2.validity.customError) {
    mostrarError(email2, mensajeDe(email2));
  }
};

email.addEventListener("input", revisarCorreos);
email2.addEventListener("input", revisarCorreos);

const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");

comentarios.addEventListener("input", () => {
  contador.textContent = comentarios.value.length;
  console.log("Caracteres:", comentarios.value.length);
});

const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");

nivel.addEventListener("input", () => {
  valorNivel.textContent = nivel.value;
  console.log("Nivel:", nivel.value);
});

form.querySelectorAll("input, select, textarea").forEach(campo => {
  campo.addEventListener("input", () => {
    if (campo.checkValidity()) {
      quitarError(campo);
      console.log(`Corregido: ${campo.name || campo.id}`);
    }
  });
});


form.addEventListener("reset", () => {
  form.querySelectorAll("input, select, textarea").forEach(campo => {
    quitarError(campo);
  });
  email2.setCustomValidity("");
  contador.textContent = 0;
  valorNivel.textContent = 5;
  console.log("Formulario borrado");
});

// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

// TODO: con el evento "click" de #verResumen:
//       · const datos = new FormData(form);
//       · recórrelo con for (const [campo, valor] of datos) y pinta un <li class="list-group-item"> por par
//         en #resumen (createElement y textContent; si el valor está vacío, «(vacío)»);
//       · escribe en #avisoResumen cuántos datos hay y por qué falta «Repite el correo».
