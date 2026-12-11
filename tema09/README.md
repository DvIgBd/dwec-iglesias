# Tarea 9 · Laboratorio de eventos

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
   - [Ejercicios 1 y 2 · Formas de enganchar un evento y teclado](#ejercicios-1-y-2--formas-de-enganchar-un-evento-y-teclado)
   - [Ejercicios 3 y 4 · Captura, burbujeo y delegación](#ejercicios-3-y-4--captura-burbujeo-y-delegación)
   - [Ejercicio 5 · Expresiones regulares](#ejercicio-5--expresiones-regulares)
   - [Ejercicio 6 · Preferencias en cookies](#ejercicio-6--preferencias-en-cookies)
5. [Uso de IA](#uso-de-ia)
6. [Fuentes](#fuentes)

---

## Descripción

Página web con JavaScript para practicar los eventos: las tres formas de enganchar un manejador, el teclado, la captura y el burbujeo, la delegación, las expresiones regulares y las cookies. Todos los eventos se enganchan con `addEventListener` (salvo el botón del atributo `onclick`, que está solo para reconocer esa forma), los callbacks son funciones flecha y, dentro de ellos, se usa `e.target` o `e.currentTarget` en lugar de `this`. Para probarla, basta con abrir la carpeta en VS Code, pulsar **Go Live** y usar la página con la consola abierta (F12); con doble clic (`file://`) las cookies del ejercicio 6 no se guardan.

---

## Estructura de carpetas

```text
tema09/
├── capturas/
│   ├── a-pagina.png
│   ├── a-pagina-2.png
│   ├── b-ej1-ej2.png
│   ├── b-ej1-ej2-2.png
│   ├── c-ej3-ej4.png
│   ├── c-ej3-ej4-2.png
│   ├── d-ej5-regex.png
│   ├── d-ej5-regex-2.png
│   ├── e-ej6-cookies.png
│   └── e-ej6-cookies-2.png
├── js/
│   └── app.js        # Los manejadores de los seis ejercicios
├── index.html        # Una card por ejercicio
└── README.md
```

---

## Vista general

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600"><br>
      <sub><b>a)</b> La página recién cargada: mi nombre en la barra superior, las seis cards y el ejercicio 6 sin preferencias guardadas.</sub>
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

Nada más cargar la página se ve mi nombre en la barra de navegación y una card por ejercicio. La lista del ejercicio 4 trae dos ideas de partida («Hechas: 0 de 2») y el ejercicio 6 dice «No hay preferencias guardadas.», con `document.cookie` «(vacío)». En la consola aparecen «app.js cargado» y «Ejercicio 6 · cookies: (vacío)».

---

## Ejercicios

### Ejercicios 1 y 2 · Formas de enganchar un evento y teclado

**Objetivo:** comparar el atributo `onclick`, la propiedad `.onclick` y `addEventListener`, hacer un botón que solo responda una vez, y leer el teclado: `e.key`, `e.code`, las teclas modificadoras y una casilla que solo deja escribir cifras.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600"><br>
      <sub>El registro después de pulsar los cuatro botones («Solo una vez» dos veces) y una tecla con Mayús.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/b-ej1-ej2-2.png" alt="Consola con cada clic de los botones y cada tecla pulsada" width="600"><br>
      <sub>Consola con cada clic de los botones y cada tecla pulsada.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado (formas de enganchar):** al pulsar los cuatro botones, el registro queda así:

1. **atributo onclick**: mezcla HTML y JavaScript; solo se ve en código antiguo
2. **propiedad .onclick**: segundo manejador
3. **addEventListener**: primer manejador
4. **addEventListener**: segundo manejador
5. **once**: solo responde al primer clic

Con `.onclick` sale **una sola línea** aunque se asignan dos manejadores, porque la propiedad guarda una única función y la segunda asignación sobrescribe a la primera. Con `addEventListener` salen **las dos**, porque no sustituye: va añadiendo manejadores a una lista y, al hacer clic, se ejecutan todos en el orden en que se engancharon. El botón «Solo una vez» lleva la opción `{ once: true }`, que quita el manejador después del primer clic: el texto cambia a «Ya no responde» y el segundo clic ya no añade nada. Ahí se usa `e.currentTarget` (el botón que tiene el manejador) y no `e.target` (el elemento exacto pulsado, que puede ser el icono).

**Resultado (teclado):** `e.key` es el **carácter** que produce la tecla y `e.code` es la **tecla física** del teclado: con Mayús + A, `e.key` vale «A» y `e.code` vale «KeyA» (sin Mayús, `e.key` sería «a» y `e.code` seguiría siendo «KeyA»). Las etiquetas Mayús, Ctrl y Alt se encienden en verde según `e.shiftKey`, `e.ctrlKey` y `e.altKey`. En la casilla del código postal, `preventDefault()` **cancela la acción por defecto de la tecla**, es decir, que el carácter se escriba: al teclear «18a» solo queda «18» y aparece el aviso "«a» no es una cifra: no se escribe.". Las teclas especiales (Backspace, Tab, flechas) y los atajos con Ctrl no se bloquean. Además, **Esc** limpia los registros de los ejercicios 1 y 3 desde cualquier parte de la página.

### Ejercicios 3 y 4 · Captura, burbujeo y delegación

**Objetivo:** ver el orden en que un clic recorre tres cajas anidadas en las fases de captura y burbujeo, pararlo con `stopPropagation()`, y gestionar una lista de ideas con un único manejador (delegación).

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600"><br>
      <sub>Un clic en «interior» con la captura y «Parar en medio» activados, y la lista con una idea nueva tachada.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/c-ej3-ej4-2.png" alt="Consola con el recorrido del clic y las ideas añadida y tachada" width="600"><br>
      <sub>Consola con el recorrido del clic y las ideas añadida y tachada.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado (captura y burbujeo):** con los dos interruptores activados, un clic en «interior» deja este registro:

1. captura en exterior (target: interior)
2. captura en medio (target: interior)
3. captura en interior (target: interior)
4. burbujeo en interior (target: interior)
5. burbujeo en medio (target: interior) → stopPropagation()

En la **captura** el evento baja de fuera hacia dentro (exterior → medio → interior) y en el **burbujeo** sube de dentro hacia fuera. Como «medio» llama a `stopPropagation()`, el evento ya no llega al burbujeo de «exterior». En todas las líneas el `target` es «interior», porque es el elemento que se ha pulsado, mientras que `currentTarget` va cambiando, porque es la caja cuyo manejador se está ejecutando en ese momento.

**Resultado (delegación):** la lista tiene **un solo manejador**, en el `<ul>`. Un clic en cualquier idea sube por burbujeo hasta la lista y `e.target.closest("li")` dice qué idea se ha pulsado: si se ha pulsado la ×, la borra; si no, la tacha o la destacha. Por eso las ideas nuevas responden aunque no se les haya puesto ningún manejador. Si se pulsa «Añadir» con la casilla vacía, aparece el error «Escribe una idea antes de añadirla.»; al añadir una idea y tacharla, el contador pasa a «1 de 3».

### Ejercicio 5 · Expresiones regulares

**Objetivo:** comprobar cinco campos (DNI, código postal, teléfono, matrícula y correo) con expresiones regulares mientras se escribe, y ocultar los teléfonos de un texto.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600"><br>
      <sub>Los cinco campos (tres correctos y dos incorrectos) y el texto con los teléfonos ocultos.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/d-ej5-regex-2.png" alt="Consola con la comprobación de cada campo y los teléfonos encontrados" width="600"><br>
      <sub>Consola con la comprobación de cada campo y los teléfonos encontrados.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado (comprobador):** un único manejador de `input` en el formulario (otra vez delegación) mira el `id` del campo en el que se escribe, le aplica su expresión y lo marca en verde o en rojo. Debajo se muestra la expresión usada. Las expresiones son:

| Campo | Expresión | Qué exige |
|---|---|---|
| DNI | `/^[0-9]{8}[A-Z]$/i` | Ocho cifras y una letra. |
| Código postal | `/^(0[1-9]\|[1-4][0-9]\|5[0-2])[0-9]{3}$/` | Provincia de 01 a 52 y tres cifras más. |
| Teléfono | `/^[6789][0-9]{8}$/` | Nueve cifras, empezando por 6, 7, 8 o 9. |
| Matrícula | `/^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i` | Cuatro cifras, un espacio opcional y tres consonantes (sin vocales, Ñ ni Q). |
| Correo | `/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i` | Nombre, `@`, dominio, punto y terminación de al menos dos letras. |

Por ejemplo, «512345678» falla como teléfono porque empieza por 5, y «1234 BAD» falla como matrícula porque la A es una vocal. `^` y `$` obligan a que la expresión cubra **el texto entero**, del principio al final: sin ellos, `test()` daría por bueno un texto que solo *contiene* un DNI válido, como «abc12345678Zxyz».

**Resultado (ocultar teléfonos):** el botón cambia cada teléfono del texto por `*********` y cuenta cuántos había: con el texto de partida oculta **3** (612345678, 958123456 y 711222333) y deja «2026» como está, porque no tiene nueve cifras. Funciona gracias a la `g` (global) de `/[6789][0-9]{8}/g`: **sin la `g`**, `replace()` solo cambiaría el primer teléfono y `match()` devolvería únicamente la primera coincidencia, así que la cuenta saldría 1.

### Ejercicio 6 · Preferencias en cookies

**Objetivo:** guardar el nombre y el tema (claro u oscuro) en cookies, aplicarlos al volver a cargar la página y poder borrarlos.

<div align="center">
<table>
  <tr>
    <td align="center">
      <img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600"><br>
      <sub>Después de guardar «David Iglesias» con el tema oscuro y recargar la página.</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="capturas/e-ej6-cookies-2.png" alt="Consola tras recargar: las cookies guardadas" width="600"><br>
      <sub>Consola tras recargar: las cookies guardadas.</sub>
    </td>
  </tr>
</table>
</div>

**Resultado:** al guardar «David Iglesias» con el tema oscuro y recargar, la página entera se pone en oscuro, el formulario aparece relleno y se lee «Hola, David Iglesias. Tu tema es el oscuro.». En `document.cookie` hay `nombre=David%20Iglesias; tema=oscuro`: el espacio sale como `%20` porque el valor se guarda con `encodeURIComponent()` y se lee con `decodeURIComponent()`. Si el nombre está vacío, se marca el error y no se guarda nada.

Cada cookie se guarda con estos atributos:

- `max-age=2592000`: dura **30 días**, contados en segundos (60 × 60 × 24 × 30).
- `path=/`: vale para todas las páginas del sitio.
- `SameSite=Lax`: el navegador no la envía en las peticiones que otras webs hacen hacia este sitio, salvo al llegar desde un enlace normal.

Para **borrar** una cookie, se vuelve a escribir vacía, con `max-age=0` y con el mismo `path`; el navegador la da por caducada y la elimina. Es lo que hace el botón «Borrar cookies», que después vuelve a mostrar «No hay preferencias guardadas.».

---

## Uso de IA

He utilizado **Claude** (Anthropic) para:

- **Comentar el código** de `app.js`.
- **Este README**: la estructura, el formato y la revisión ortográfica, a partir de mi redacción original.

---

## Fuentes

- [W3Schools · JavaScript Tutorial](https://www.w3schools.com/js/)
- [MDN Web Docs · JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript)
