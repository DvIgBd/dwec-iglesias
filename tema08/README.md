# Tarea 8 · Formulario de inscripción

| | |
|---|---|
| **Autor** | David Iglesias Borland |
| **Módulo** | Desarrollo Web en Entorno Cliente (DWEC) |
| **Curso** | 2.º DAW · 2026-27 |

---

## Índice

1. [Descripción](#descripción)
2. [Estructura de carpetas](#estructura-de-carpetas)
3. [Vista general](#vista-general)
4. [Ejercicios](#ejercicios)
   - [Ejercicio 2 · El mensaje del navegador](#ejercicio-2--el-mensaje-del-navegador)
   - [Ejercicio 3 · Lo que llega por GET](#ejercicio-3--lo-que-llega-por-get)
   - [Ejercicio 4 · Los errores junto a cada campo](#ejercicio-4--los-errores-junto-a-cada-campo)
   - [Ejercicios 5 y 6 · Eventos y resumen con FormData](#ejercicios-5-y-6--eventos-y-resumen-con-formdata)
5. [Reflexión](#reflexión)
6. [Uso de IA](#uso-de-ia)
7. [Fuentes](#fuentes)

---

## Descripción

Formulario de inscripción a unas jornadas de desarrollo web, maquetado con Bootstrap y validado con JavaScript. El formulario se envía por GET a `recibido.html`, que lee los datos de la URL con `URLSearchParams` y los muestra en una tabla. Los callbacks están escritos con funciones flecha, dentro de ellos se usa `e.target` en vez de `this`, y los errores se muestran junto a cada campo, sin `alert()`. Para probarlo, basta con abrir la carpeta en VS Code, pulsar **Go Live** y usar el formulario con la consola abierta (F12).

---

## Estructura de carpetas

```text
tema08/
├── capturas/
│   ├── a-pagina.png
│   ├── a-pagina-2.png
│   ├── b-ej2-navegador.png
│   ├── c-ej3-recibido.png
│   ├── c-ej3-recibido-2.png
│   ├── d-ej4-errores.png
│   ├── d-ej4-errores-2.png
│   ├── e-ej5-ej6.png
│   └── e-ej5-ej6-2.png
├── js/
│   ├── app.js        # Validación, eventos de los campos y resumen con FormData
│   └── recibido.js   # Lee los datos de la URL y los pinta en la tabla
├── index.html        # El formulario (dos fieldset) y la tarjeta del resumen
├── recibido.html     # La página que recibe el formulario por GET
└── README.md
```

---

## Vista general

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600"><br>
      <sub><b>a)</b> La página recién cargada: mi nombre en la barra superior, el formulario con sus dos fieldset y la tarjeta del resumen.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/a-pagina-2.png" alt="Consola al cargar la página" width="600"><br>
      <sub>Consola al cargar la página.</sub>
    </td>
  </tr>
</table>
</div>

Nada más cargar la página se ve mi nombre en la barra de navegación y el formulario dividido en dos `fieldset`:

- **Tus datos:** nombre y apellidos, correo, repetición del correo, teléfono (opcional) y fecha de nacimiento.
- **Tu inscripción:** modalidad (`select`), taller de la tarde (tres `radio`), nivel de JavaScript (`range` con su `output`), comentarios (`textarea` con contador) y la casilla de las condiciones.

A la derecha está la tarjeta «Resumen antes de enviar». El formulario lleva `novalidate`, así que la validación la hace el JavaScript y no el navegador. La consola solo muestra «app.js cargado».

---

## Ejercicios

### Ejercicio 2 · El mensaje del navegador

**Objetivo:** ver cómo valida el navegador por sí solo con los atributos de HTML (`required`, `type="email"`, `pattern`, `minlength`, `min`/`max`) y comprobar qué pasa si se quita un `required` desde las herramientas de desarrollo.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600"><br>
      <sub>Sin <code>novalidate</code>, el navegador para el envío en el primer campo que falla: el correo.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado:** para ver el mensaje del navegador quité `novalidate` del `<form>` desde F12. Con el nombre bien escrito y «david.iglesias» en el correo, al enviar, el navegador se para en el correo y muestra su propio aviso: «Incluye una '@' en la dirección de correo electrónico. A 'david.iglesias' le falta una '@'.». El evento `submit` ni siquiera llega a lanzarse, así que en la consola no aparece nada.

Después, con `novalidate` otra vez en su sitio, quité el `required` del nombre desde F12, dejé el nombre vacío y rellené el resto: el formulario **se envió** y en `recibido.html` llegó `nombre=` sin valor. Como el JavaScript se apoya en los mismos atributos (`checkValidity()`), al borrar el atributo desaparece también la regla. Cualquiera puede tocar el HTML o el JavaScript desde su navegador, o mandar la petición sin pasar por el formulario, así que la validación del cliente solo sirve para ayudar al usuario: los datos hay que **volver a validarlos en el servidor**.

### Ejercicio 3 · Lo que llega por GET

**Objetivo:** enviar el formulario por GET a `recibido.html` y mostrar en una tabla los datos que llegan en la URL.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600"><br>
      <sub><code>recibido.html</code> con la consulta en la barra de direcciones y los datos en la tabla.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/c-ej3-recibido-2.png" alt="Consola de recibido.html con cada dato recibido" width="600"><br>
      <sub>Consola de <code>recibido.html</code>: la consulta tal cual, cada par <code>name = valor</code> y el total.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado:** con GET, los datos viajan en la propia URL, detrás del `?`, como pares `name=valor` separados por `&`:

```text
?nombre=David+Iglesias+Borland&email=david%40ejemplo.es&telefono=&nacimiento=2000-01-01&modalidad=presencial&taller=javascript&nivel=7&comentarios=Traigo+mi+port%C3%A1til.&condiciones=si
```

El navegador codifica los caracteres especiales: los espacios pasan a `+`, la `@` a `%40` y la `á` a `%C3%A1`. `recibido.js` usa `URLSearchParams`, que separa los pares y los decodifica, y pinta cada dato con `textContent` (nunca con `innerHTML`, porque vienen de fuera). El teléfono llega vacío y la tabla muestra «(vacío)».

Llegan **9 datos**. El campo «Repite el correo» **no llega** porque no tiene atributo `name`: solo se envían los campos que lo tienen. Una contraseña nunca se mandaría por GET, porque queda a la vista en la barra de direcciones y se guarda en el historial, en los marcadores y en los registros del servidor.

### Ejercicio 4 · Los errores junto a cada campo

**Objetivo:** validar el formulario con JavaScript al enviarlo y mostrar el mensaje de cada error debajo de su campo, con el borde rojo de Bootstrap.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/d-ej4-errores.png" alt="Los errores debajo de cada campo" width="600"><br>
      <sub>Ocho errores al enviar el formulario casi vacío.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/d-ej4-errores-2.png" alt="Consola con un error por campo" width="600"><br>
      <sub>Consola: un mensaje por cada campo que falla y «Hay errores: no se envía».</sub>
    </td>
  </tr>
</table>
</div>

**Resultado:** el manejador del `submit` cancela el envío con `e.preventDefault()`, recorre los campos con `checkValidity()` y, si alguno falla, llama a `mostrarError()`, que añade la clase `is-invalid` y escribe el mensaje en el `.invalid-feedback` del campo. El foco va al primer campo con error. Cada mensaje sale de un sitio distinto según la propiedad de `validity` que falla:

| Campo | Lo que escribí | Propiedad de `validity` | De dónde sale el mensaje |
|---|---|---|---|
| Nombre | «Da» | `tooShort` | Plantilla con `campo.minLength`: «Escribe al menos 3 caracteres.» |
| Correo | «david@» | `typeMismatch` | Texto fijo en `mensajeDe()`: «Escribe un correo válido: nombre@dominio.es.» |
| Teléfono | «12345» | `patternMismatch` | El atributo `title` del campo: «Nueve cifras sin espacios» |
| Repite el correo, fecha, modalidad, taller y condiciones | (vacíos) | `valueMissing` | El objeto `OBLIGATORIOS`, por `name` (o por `id` en «Repite el correo») |

Si todo es correcto, se llama a `e.target.submit()`, que envía el formulario sin volver a lanzar el evento `submit`.

### Ejercicios 5 y 6 · Eventos y resumen con FormData

**Objetivo:** reaccionar a lo que escribe el usuario (contador de caracteres, valor del nivel, comprobación de los dos correos) y mostrar un resumen de lo que se enviaría con `new FormData(form)`.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600"><br>
      <sub>Los correos no coinciden, el nivel en 8, 19 caracteres en el comentario y el resumen con 8 datos.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/e-ej5-ej6-2.png" alt="Consola con los eventos y el resumen" width="600"><br>
      <sub>Consola con los eventos de los campos y el resumen.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado (eventos):** todos usan el evento `input`, que salta con cada cambio:

- **Correos:** al escribir «david@ejemplo.com» en el segundo correo, `comprobarCorreos()` pone un error propio con `setCustomValidity("Los dos correos no coinciden.")` y aparece debajo del campo sin esperar al envío. El listener también está en el primer correo, para que el error se quite si se corrige cualquiera de los dos. `setCustomValidity("")` lo borra.
- **Nivel:** al mover el `range` de 5 a 8, el `<output>` cambia a «8 de 10» y la consola muestra «Nivel: 6», «Nivel: 7» y «Nivel: 8».
- **Contador:** al escribir «Traigo mi portátil.», el contador marca «19 de 200 caracteres».
- **Errores:** un listener común quita el error de un campo en cuanto vuelve a ser válido, y el botón «Borrar» (evento `reset`) limpia los errores, el contador, el nivel y el resumen.

**Resultado (resumen):** «Ver resumen» crea `new FormData(form)` y pinta un `<li>` por cada par `name → valor`. Salen **8 datos**: «Repite el correo» no aparece porque no tiene `name`; las condiciones tampoco, porque la casilla no está marcada; y la fecha y el teléfono salen como «(vacío)». Es exactamente lo que se enviaría por GET en ese momento.

---

## Reflexión

Validar con JavaScript permite controlar el mensaje y el momento: en vez de la burbuja del navegador, que solo enseña el primer error y con el texto que él decide, el formulario muestra todos los errores a la vez, junto a cada campo y con mis propios textos. Además, permite comprobaciones que el HTML no puede hacer solo, como que los dos correos coincidan.

Aun así, ni la validación del navegador ni la de JavaScript bastan: las dos ocurren en el equipo del usuario, que puede quitar un `required` desde F12, como hice en el ejercicio 2, o mandar la petición directamente. Por eso el servidor tiene que volver a validar todo lo que recibe.

En cuanto a `this`: si el manejador del `submit` es una función flecha, `this` no es el formulario, porque la flecha no tiene su propio `this` y toma el del sitio donde se escribió (aquí, `window`). Por eso dentro de los callbacks se usa `e.target`, que sí es el formulario que lanzó el evento.

---

## Uso de IA

La estructura, el formato y la revisión ortográfica de este README se hicieron con ayuda de **Claude** (Anthropic), a partir de mi redacción original. También usé Claude para escribir los comentarios del código.

---

## Fuentes

- [MDN Web Docs · ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState)
- [MDN Web Docs · HTMLInputElement: setCustomValidity()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/setCustomValidity)
- [MDN Web Docs · FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)
- [MDN Web Docs · URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)
- [Bootstrap 5.3 · Validation](https://getbootstrap.com/docs/5.3/forms/validation/)
