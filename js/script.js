// ============================================================
// BITÁCORA DE CRIATURAS DEL FOLCLORE CHILENO
// script.js — lógica de interacción, validación y persistencia
// ============================================================

const STORAGE_KEY = 'bitacoraCriptidos';

// ---------- Referencias al DOM ----------
const form = document.getElementById('form-avistamiento');
const campoTestigo = document.getElementById('testigo');
const campoCriatura = document.getElementById('criatura');
const campoLugar = document.getElementById('lugar');
const campoFecha = document.getElementById('fecha');
const campoEmail = document.getElementById('email');
const campoEmail2 = document.getElementById('email2');
const campoDescripcion = document.getElementById('descripcion');
const campoTerror = document.getElementById('terror');
const terrorValor = document.getElementById('terror-valor');
const contadorDesc = document.getElementById('contador-desc');
const listaAvistamientos = document.getElementById('lista-avistamientos');
const mensajeVacio = document.getElementById('mensaje-vacio');
const filtrosContenedor = document.getElementById('filtros');
const btnLimpiar = document.getElementById('btn-limpiar');

const NOMBRES_CRIATURAS = {
  trauco: 'Trauco',
  pincoya: 'Pincoya',
  imbunche: 'Imbunche',
  caleuche: 'Caleuche',
  chupacabra: 'Chupacabra',
  basilisco: 'Basilisco de Chillán',
  otro: 'Otro / No identificado'
};

let filtroActivo = 'todos';

// ---------- Interactividad básica (evento: input) ----------
// Actualiza en vivo el valor mostrado del "medidor de miedo"
campoTerror.addEventListener('input', () => {
  terrorValor.textContent = campoTerror.value;
});

// Contador de caracteres en vivo para la descripción
campoDescripcion.addEventListener('input', () => {
  const longitud = campoDescripcion.value.trim().length;
  contadorDesc.textContent = `${longitud}/20`;
  contadorDesc.style.color = longitud >= 20 ? 'var(--musgo)' : 'var(--ambar)';
});

// ---------- Validación en vivo (eventos: input / change) ----------
[campoTestigo, campoLugar, campoEmail, campoEmail2, campoDescripcion].forEach(campo => {
  campo.addEventListener('input', () => validarCampo(campo.id));
});
campoCriatura.addEventListener('change', () => validarCampo('criatura'));
campoFecha.addEventListener('change', () => validarCampo('fecha'));

// ---------- Reglas de validación (5 reglas: requerido, formato, longitud, coincidencia, fecha no futura) ----------
function esEmailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

function validarCampo(id) {
  let esValido = true;
  let mensaje = '';

  switch (id) {
    case 'testigo': {
      const valor = campoTestigo.value.trim();
      if (!valor) { mensaje = 'El nombre del testigo es obligatorio.'; esValido = false; }
      else if (valor.length < 3) { mensaje = 'Debe tener al menos 3 caracteres.'; esValido = false; }
      break;
    }
    case 'criatura': {
      if (!campoCriatura.value) { mensaje = 'Selecciona una criatura.'; esValido = false; }
      break;
    }
    case 'lugar': {
      if (!campoLugar.value.trim()) { mensaje = 'Indica el lugar del avistamiento.'; esValido = false; }
      break;
    }
    case 'fecha': {
      const valor = campoFecha.value;
      const hoy = new Date().toISOString().split('T')[0];
      if (!valor) { mensaje = 'La fecha es obligatoria.'; esValido = false; }
      else if (valor > hoy) { mensaje = 'La fecha no puede ser futura.'; esValido = false; }
      break;
    }
    case 'email': {
      const valor = campoEmail.value.trim();
      if (!valor) { mensaje = 'El email es obligatorio.'; esValido = false; }
      else if (!esEmailValido(valor)) { mensaje = 'Formato de email inválido.'; esValido = false; }
      break;
    }
    case 'email2': {
      if (!campoEmail2.value.trim()) { mensaje = 'Confirma tu email.'; esValido = false; }
      else if (campoEmail2.value.trim() !== campoEmail.value.trim()) { mensaje = 'Los correos no coinciden.'; esValido = false; }
      break;
    }
    case 'descripcion': {
      const valor = campoDescripcion.value.trim();
      if (!valor) { mensaje = 'Describe el encuentro.'; esValido = false; }
      else if (valor.length < 20) { mensaje = 'Mínimo 20 caracteres para un buen registro.'; esValido = false; }
      break;
    }
  }

  const contenedor = document.getElementById(id).closest('.campo');
  const spanError = document.getElementById(`error-${id}`);
  contenedor.classList.toggle('invalido', !esValido);
  contenedor.classList.toggle('valido', esValido);
  spanError.textContent = mensaje;
  return esValido;
}

function validarFormulario() {
  const ids = ['testigo', 'criatura', 'lugar', 'fecha', 'email', 'email2', 'descripcion'];
  const resultados = ids.map(validarCampo);
  return resultados.every(Boolean);
}

// ---------- Persistencia en LocalStorage ----------
function obtenerAvistamientos() {
  try {
    const datos = localStorage.getItem(STORAGE_KEY);
    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.warn('No se pudo leer la bitácora almacenada, se inicia vacía.', error);
    return [];
  }
}

function guardarAvistamientos(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

function agregarAvistamiento(datos) {
  const avistamientos = obtenerAvistamientos();
  avistamientos.push(datos);
  guardarAvistamientos(avistamientos);
}

function eliminarAvistamiento(id) {
  const avistamientos = obtenerAvistamientos().filter(a => a.id !== id);
  guardarAvistamientos(avistamientos);
  renderizarLista();
}

// ---------- Generación dinámica de elementos (createElement / append / remove) ----------
function crearTarjeta(avistamiento) {
  const li = document.createElement('li');
  li.className = 'tarjeta';
  li.dataset.id = avistamiento.id;
  li.dataset.criatura = avistamiento.criatura;

  const top = document.createElement('div');
  top.className = 'tarjeta-top';

  const nombreCriatura = document.createElement('span');
  nombreCriatura.className = 'tarjeta-criatura';
  nombreCriatura.textContent = NOMBRES_CRIATURAS[avistamiento.criatura] || avistamiento.criatura;

  const btnEliminar = document.createElement('button');
  btnEliminar.className = 'btn-eliminar';
  btnEliminar.type = 'button';
  btnEliminar.textContent = 'Eliminar';
  btnEliminar.addEventListener('click', () => eliminarAvistamiento(avistamiento.id));

  top.append(nombreCriatura, btnEliminar);

  const meta = document.createElement('p');
  meta.className = 'tarjeta-meta';
  meta.textContent = `Testigo: ${avistamiento.testigo} · Lugar: ${avistamiento.lugar} · Fecha: ${avistamiento.fecha}`;

  const desc = document.createElement('p');
  desc.className = 'tarjeta-desc';
  desc.textContent = avistamiento.descripcion;

  const terror = document.createElement('p');
  terror.className = 'tarjeta-terror';
  terror.textContent = `Nivel de miedo: ${avistamiento.terror}/10`;

  li.append(top, meta, desc, terror);
  return li;
}

function crearChip(valor, etiqueta) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'chip' + (filtroActivo === valor ? ' activo' : '');
  btn.textContent = etiqueta;
  btn.dataset.filtro = valor;
  btn.addEventListener('click', () => {
    filtroActivo = valor;
    renderizarLista();
  });
  return btn;
}

function renderizarFiltros(avistamientos) {
  const criaturasPresentes = [...new Set(avistamientos.map(a => a.criatura))];
  filtrosContenedor.innerHTML = '';
  filtrosContenedor.appendChild(crearChip('todos', 'Todos'));
  criaturasPresentes.forEach(c => {
    filtrosContenedor.appendChild(crearChip(c, NOMBRES_CRIATURAS[c] || c));
  });
}

function renderizarLista() {
  const avistamientos = obtenerAvistamientos();
  const visibles = filtroActivo === 'todos'
    ? avistamientos
    : avistamientos.filter(a => a.criatura === filtroActivo);

  listaAvistamientos.innerHTML = '';
  mensajeVacio.style.display = visibles.length ? 'none' : 'block';

  visibles
    .slice()
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .forEach(a => listaAvistamientos.appendChild(crearTarjeta(a)));

  renderizarFiltros(avistamientos);
}

// ---------- Envío del formulario (evento: submit) ----------
form.addEventListener('submit', (evento) => {
  evento.preventDefault(); // evita el envío/recarga mientras existan errores

  if (!validarFormulario()) {
    return;
  }

  const nuevoAvistamiento = {
    id: crypto.randomUUID ? crypto.randomUUID() : `av-${Date.now()}`,
    testigo: campoTestigo.value.trim(),
    criatura: campoCriatura.value,
    lugar: campoLugar.value.trim(),
    fecha: campoFecha.value,
    email: campoEmail.value.trim(),
    descripcion: campoDescripcion.value.trim(),
    terror: campoTerror.value
  };

  agregarAvistamiento(nuevoAvistamiento);
  form.reset();
  terrorValor.textContent = '5';
  contadorDesc.textContent = '0/20';
  document.querySelectorAll('.campo').forEach(c => c.classList.remove('valido', 'invalido'));
  filtroActivo = 'todos';
  renderizarLista();
});

// Limpieza manual del formulario (evento: click)
btnLimpiar.addEventListener('click', () => {
  document.querySelectorAll('.campo').forEach(c => c.classList.remove('valido', 'invalido'));
  document.querySelectorAll('.error-msg').forEach(e => { e.textContent = ''; });
  terrorValor.textContent = '5';
  contadorDesc.textContent = '0/20';
});

// ---------- Inicialización ----------
document.addEventListener('DOMContentLoaded', renderizarLista);
