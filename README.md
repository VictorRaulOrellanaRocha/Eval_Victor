# 🌫️ Bitácora de Criaturas del Folclore Chileno

Mini-aplicación web interactiva desarrollada para la **Evaluación Final Unidad III — Programación Web**.
Un cuaderno de campo digital para registrar avistamientos de criaturas de la tradición oral chilena
(Trauco, Pincoya, Imbunche, Caleuche, Chupacabra, Basilisco de Chillán, etc.), pensado como un tema
poco convencional para una evaluación universitaria.

## 🎯 Objetivo

Integrar componentes de JavaScript con una maqueta HTML/CSS, aplicando manipulación del DOM, manejo
de eventos, validaciones de formulario y persistencia de datos, siguiendo buenas prácticas de
desarrollo frontend.

## ✅ Requerimientos cumplidos

| Requerimiento | Estado | Dónde |
|---|---|---|
| Estructura y maqueta (HTML/CSS/JS separados) | ✅ | `index.html`, `css/style.css`, `js/script.js` |
| Diseño usable y con jerarquía visual | ✅ | `css/style.css` (paleta, tipografía, estados) |
| Manipulación del DOM (texto/atributos/clases) | ✅ | `validarCampo()`, `crearTarjeta()` |
| ≥ 3 eventos distintos | ✅ | `input`, `change`, `submit`, `click` (4 eventos) |
| Generación dinámica (createElement/append/remove) | ✅ | `crearTarjeta()`, `crearChip()`, `eliminarAvistamiento()` |
| Formulario ≥ 4 campos, ≥ 5 reglas de validación | ✅ | 7 campos · reglas: requerido, formato (email), longitud (nombre y descripción), coincidencia (email), fecha no futura |
| Mensajes de error y feedback visual (clases CSS) | ✅ | clases `.valido` / `.invalido`, `.error-msg` |
| Prevención de envío con errores (`preventDefault`) | ✅ | listener `submit` en `script.js` |
| Persistencia (LocalStorage) | ✅ | `obtenerAvistamientos()` / `guardarAvistamientos()` |
| Compatibilidad / responsive básico | ✅ | *media queries* en 420px / 560px / 900px, ver evidencias |
| Sin errores críticos en consola | ✅ | ver evidencias (DevTools) |
| Código ordenado, funciones reutilizables | ✅ | nombres descriptivos en español, funciones puras separadas por responsabilidad |
| Repositorio con ≥ 4 commits | ✅ | ver `git log` — 6+ commits por avance |
| README con evidencias | ✅ | esta sección |

## 🗂️ Estructura del proyecto

```
bitacora-criptidos/
├── index.html          # Maqueta principal
├── css/
│   └── style.css        # Presentación (paleta, tipografía, responsive)
├── js/
│   └── script.js         # Comportamiento (DOM, eventos, validación, LocalStorage)
├── capturas/             # Evidencias de ejecución (agregar pantallazos aquí)
├── MANUAL.md             # Manual de construcción y flujo de commits/GitHub
└── README.md
```

## ▶️ Instrucciones de ejecución

No requiere instalación ni dependencias.

1. Descarga o clona el repositorio.
2. Abre `index.html` directamente en el navegador (doble clic), **o** sirve la carpeta con un
   servidor local simple, por ejemplo:
   ```bash
   npx serve .
   # o
   python3 -m http.server 8080
   ```
3. Completa el formulario de "Nuevo avistamiento" y presiona **Registrar avistamiento**.
4. Los registros quedan guardados en `localStorage`: si recargas la página o cierras el navegador,
   la bitácora se mantiene.
5. Usa los filtros ("chips") sobre la lista para ver solo los avistamientos de una criatura.

## 🧪 Validaciones implementadas

| Campo | Reglas |
|---|---|
| Nombre del testigo | Requerido, longitud mínima 3 caracteres |
| Criatura avistada | Requerido |
| Lugar del avistamiento | Requerido |
| Fecha del avistamiento | Requerido, no puede ser una fecha futura |
| Email de contacto | Requerido, formato válido |
| Confirmar email | Requerido, debe coincidir con el email |
| Descripción del encuentro | Requerido, longitud mínima 20 caracteres |

## 🖼️ Evidencias

> Reemplaza estas referencias por tus propios pantallazos dentro de `capturas/` antes de entregar.

- `capturas/01-formulario-vacio.png` — Vista inicial del formulario.
- `capturas/02-validaciones.png` — Formulario con errores mostrando feedback visual.
- `capturas/03-registro-exitoso.png` — Tarjeta creada dinámicamente en la bitácora.
- `capturas/04-localstorage.png` — DevTools → Application → Local Storage mostrando los datos guardados.
- `capturas/05-responsive-mobile.png` — Vista en tamaño de pantalla móvil.
- `capturas/06-consola-sin-errores.png` — DevTools → Console sin errores críticos.

## 💬 Preguntas de cierre

**1. ¿Qué validación fue la más compleja y cómo la resolviste?**
La validación de la fecha, porque no bastaba con que fuera un campo requerido: también debía impedir
fechas futuras (no tendría sentido "registrar" un avistamiento que aún no ha ocurrido). Se resolvió
comparando el valor del input tipo `date` (formato `YYYY-MM-DD`) contra la fecha actual generada con
`new Date().toISOString().split('T')[0]`, aprovechando que ese formato se puede comparar como texto.

**2. ¿Qué parte del DOM te permitió mejorar más la experiencia de usuario?**
La generación dinámica de las tarjetas (`crearTarjeta`) y los *chips* de filtro (`crearChip`), porque
permiten que la bitácora crezca y se reorganice sin recargar la página, y que el usuario pueda explorar
sus propios registros por tipo de criatura de forma inmediata.

**3. Si tuvieras 2 horas más, ¿qué mejora implementarías y por qué?**
Agregaría edición de registros existentes (no solo creación y eliminación) y un modo de exportar/importar
la bitácora como archivo `.json`, para poder respaldar o compartir los avistamientos entre dispositivos
sin depender únicamente de `localStorage`.

## 🔧 Manual de construcción y flujo de Git/GitHub

Ver [`MANUAL.md`](./MANUAL.md) para el paso a paso completo de cómo se construyó esta evaluación,
el detalle de cada commit y cómo subir el repositorio a GitHub.
