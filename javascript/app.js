/* Motor de la página: navegación, ejecución de ejercicios y progreso. */

/* ---------- Mezclar lecciones y tandas de ejercicios en un solo índice ---------- */

const RUTA = (() => {
  const teoria = LECCIONES.filter(l => l.tipo !== 'portada');
  const portada = LECCIONES.find(l => l.tipo === 'portada');
  const orden = [];

  // Números de lección según el temario original de Codeable
  const numeroDe = {
    intro: 1, modelo: 2, variables: 3, primitivos: 4,
    'objetos-funciones': 5, igualdad: 7, propiedades: 9, mutaciones: 11
  };

  teoria.forEach(l => orden.push({ ...l, n: numeroDe[l.id] }));
  TANDAS.forEach(t => orden.push({
    id: t.id, titulo: t.titulo, tipo: 'ejercicios', n: t.leccion,
    resumen: t.items.length + ' ejercicios', tanda: t
  }));

  orden.sort((a, b) => a.n - b.n);
  return [portada, ...orden];
})();

const porId = Object.fromEntries(RUTA.map(l => [l.id, l]));

/* ---------- Progreso guardado ---------- */

const CLAVE = 'hiloyetiqueta.v1';
const progreso = (() => {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; }
  catch { return {}; }
})();

function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(progreso)); } catch {}
}

function marcarHecho(clave) {
  if (!progreso[clave]) { progreso[clave] = true; guardar(); pintarProgreso(); }
}

function totalEjercicios() {
  return TANDAS.reduce((s, t) => s + t.items.length, 0);
}
function hechos() {
  return Object.keys(progreso).filter(k => progreso[k]).length;
}

function pintarProgreso() {
  const n = hechos(), total = totalEjercicios();
  document.getElementById('progreso-global').textContent = n + '/' + total;
  document.querySelectorAll('.indice a').forEach(a => {
    const l = porId[a.dataset.id];
    if (!l || l.tipo !== 'ejercicios') return;
    const listos = l.tanda.items.filter((_, i) => progreso[l.id + ':' + i]).length;
    const marca = a.querySelector('.marca');
    if (marca) marca.textContent = listos === l.tanda.items.length ? '✓' : (listos ? listos + '/' + l.tanda.items.length : '');
  });
}

/* ---------- Índice lateral ---------- */

function construirIndice() {
  const cont = document.getElementById('indice-lista');
  let html = '<div class="indice-grupo">Semana 1</div>';
  RUTA.forEach(l => {
    if (l.tipo === 'portada') {
      html += `<a href="#${l.id}" data-id="${l.id}"><span class="n">·</span><span>${l.titulo}</span></a>`;
      return;
    }
    const clase = l.tipo === 'ejercicios' ? ' es-ejercicio' : '';
    html += `<a href="#${l.id}" data-id="${l.id}" class="${clase}">
      <span class="n">${l.n}</span>
      <span style="flex:1">${l.titulo}</span>
      <span class="marca" style="font-size:11px;color:var(--bien);font-weight:700"></span>
    </a>`;
  });
  cont.innerHTML = html;
}

/* ---------- Mapa de la portada ---------- */

function construirMapa() {
  const cont = document.getElementById('mapa-portada');
  if (!cont) return;
  cont.innerHTML = RUTA.filter(l => l.tipo !== 'portada').map(l => `
    <a class="tarjeta-mapa${l.tipo === 'ejercicios' ? ' ejercicio' : ''}" href="#${l.id}">
      <span class="n">${l.n}</span>
      <span class="cuerpo">
        <span class="t">${l.titulo}</span>
        <span class="d">${l.resumen}</span>
      </span>
    </a>`).join('');
}

/* ---------- Render de una tanda de ejercicios ---------- */

function htmlTanda(t) {
  let html = `<p class="eyebrow" style="margin-top:0">Lección ${t.leccion} · Práctica</p>
    <h1>${t.titulo}</h1>
    <div class="bajada">${t.intro}</div>`;

  t.items.forEach((it, i) => {
    const clave = t.id + ':' + i;
    const listo = progreso[clave];
    html += `<section class="taller" data-tanda="${t.id}" data-i="${i}">
      <header class="taller-cab">
        <span class="taller-num">${i + 1}</span>
        <span class="taller-tit">${it.titulo}</span>
        <span class="taller-estado ${listo ? 'ok' : ''}">${listo ? '✓ resuelto' : ''}</span>
      </header>
      <div class="taller-cuerpo">${it.enunciado}</div>`;

    if (it.tipo === 'codigo') {
      html += `<div class="editor-caja">
          <textarea class="editor" spellcheck="false" rows="5">${escapar(it.inicial || '')}</textarea>
        </div>
        <div class="taller-mandos">
          <button class="btn btn-correr" data-accion="correr">Ejecutar</button>
          ${it.pista ? '<button class="btn btn-menudo" data-accion="pista">Pista</button>' : ''}
          <button class="btn btn-menudo" data-accion="solucion">Ver solución</button>
          <button class="btn btn-menudo" data-accion="reiniciar">Reiniciar</button>
          <span class="taller-tecla">⌘↵</span>
        </div>
        ${it.pista ? `<div class="pista-caja"><span class="cl-rotulo">Pista</span>${it.pista}</div>` : ''}
        <div class="solucion-caja"><span class="cl-rotulo">Una solución posible</span><pre class="bloque"><code>${escapar(it.solucion)}</code></pre></div>
        <div class="consola"></div>`;
    } else {
      html += `<div class="taller-cuerpo quiz">`;
      it.opciones.forEach((o, j) => {
        html += `<button class="opcion" data-j="${j}">${o.txt}</button>`;
      });
      html += `<div class="veredicto"></div></div>`;
    }

    html += `</section>`;
  });

  return html;
}

function escapar(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ---------- Ejecutar el código del alumno ---------- */

function ejecutar(seccion) {
  const t = TANDAS.find(x => x.id === seccion.dataset.tanda);
  const it = t.items[+seccion.dataset.i];
  const codigo = seccion.querySelector('.editor').value;
  const consola = seccion.querySelector('.consola');
  const salida = [];

  const falsaConsola = {
    log: (...args) => salida.push(args.map(formatear).join(' ')),
    error: (...args) => salida.push(args.map(formatear).join(' ')),
    warn: (...args) => salida.push(args.map(formatear).join(' '))
  };

  let veredicto;
  try {
    const cuerpo = `
      "use strict";
      ${it.contexto || ''}
      ${codigo}
      ;return (function(){ ${it.prueba} })();`;
    const fn = new Function('console', cuerpo);
    veredicto = fn(falsaConsola);
  } catch (e) {
    veredicto = { ok: false, msg: 'Se rompió al ejecutar:<br><b>' + escapar(e.message) + '</b>', error: true };
  }

  // Pintar consola + veredicto
  let html = '';
  if (salida.length) {
    html += '<span class="cl-rotulo">Consola</span>';
    html += salida.map(l => '<span class="cl-linea">' + escapar(l) + '</span>').join('');
  }
  html += `<div class="veredicto viva ${veredicto.ok ? 'pasa' : 'falla'}">
      <b>${veredicto.ok ? '✓ Correcto.' : '✗ Todavía no.'}</b> ${veredicto.msg}
    </div>`;
  consola.innerHTML = html;
  consola.classList.add('viva');

  if (veredicto.ok) {
    marcarHecho(t.id + ':' + seccion.dataset.i);
    const est = seccion.querySelector('.taller-estado');
    est.textContent = '✓ resuelto';
    est.classList.add('ok');
  }
}

function formatear(v) {
  if (typeof v === 'string') return v;
  if (v === undefined) return 'undefined';
  if (v === null) return 'null';
  if (typeof v === 'function') return '[función ' + (v.name || 'anónima') + ']';
  try { return JSON.stringify(v); } catch { return String(v); }
}

/* ---------- Interacciones dentro de un ejercicio ---------- */

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-accion]');
  if (btn) {
    const seccion = btn.closest('.taller');
    const t = TANDAS.find(x => x.id === seccion.dataset.tanda);
    const it = t.items[+seccion.dataset.i];
    const accion = btn.dataset.accion;

    if (accion === 'correr') ejecutar(seccion);
    if (accion === 'pista') {
      const c = seccion.querySelector('.pista-caja');
      c.classList.toggle('viva');
      btn.textContent = c.classList.contains('viva') ? 'Ocultar pista' : 'Pista';
    }
    if (accion === 'solucion') {
      const c = seccion.querySelector('.solucion-caja');
      c.classList.toggle('viva');
      btn.textContent = c.classList.contains('viva') ? 'Ocultar solución' : 'Ver solución';
    }
    if (accion === 'reiniciar') {
      seccion.querySelector('.editor').value = it.inicial || '';
      seccion.querySelector('.consola').classList.remove('viva');
    }
    return;
  }

  const op = e.target.closest('.opcion');
  if (op && !op.disabled) {
    const seccion = op.closest('.taller');
    const t = TANDAS.find(x => x.id === seccion.dataset.tanda);
    const it = t.items[+seccion.dataset.i];
    const elegida = it.opciones[+op.dataset.j];
    const caja = seccion.querySelector('.veredicto');

    seccion.querySelectorAll('.opcion').forEach((b, j) => {
      b.disabled = true;
      if (it.opciones[j].ok) b.classList.add('acierto');
    });
    if (!elegida.ok) op.classList.add('error');

    caja.className = 'veredicto viva ' + (elegida.ok ? 'pasa' : 'falla');
    caja.innerHTML = `<b>${elegida.ok ? '✓ Correcto.' : '✗ No exactamente.'}</b> ${elegida.exp}`;

    if (elegida.ok) {
      marcarHecho(t.id + ':' + seccion.dataset.i);
      const est = seccion.querySelector('.taller-estado');
      est.textContent = '✓ resuelto';
      est.classList.add('ok');
    }
  }
});

/* Cmd+Enter / Ctrl+Enter ejecuta */
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    const ed = e.target.closest('.editor');
    if (ed) { e.preventDefault(); ejecutar(ed.closest('.taller')); }
  }
  // Tab dentro del editor inserta dos espacios
  if (e.key === 'Tab' && e.target.classList.contains('editor')) {
    e.preventDefault();
    const ta = e.target, s = ta.selectionStart;
    ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd);
    ta.selectionStart = ta.selectionEnd = s + 2;
  }
});

/* ---------- Navegación ---------- */

function mostrar(id) {
  const l = porId[id] || RUTA[0];
  const main = document.getElementById('main');

  const cuerpo = l.tipo === 'ejercicios' ? htmlTanda(l.tanda) : l.html;
  const i = RUTA.indexOf(l);
  const ant = RUTA[i - 1], sig = RUTA[i + 1];

  const nav = `<nav class="pie-nav">
    ${ant ? `<a href="#${ant.id}"><span>Anterior</span><b>${ant.titulo}</b></a>` : '<a class="vacio"></a>'}
    ${sig ? `<a class="sig" href="#${sig.id}"><span>Siguiente</span><b>${sig.titulo}</b></a>` : '<a class="vacio"></a>'}
  </nav>`;

  main.innerHTML = `<article class="leccion visible">${cuerpo}${nav}</article>`;

  if (l.tipo === 'portada') construirMapa();

  document.querySelectorAll('.indice a').forEach(a => {
    a.classList.toggle('activa', a.dataset.id === l.id);
  });

  document.getElementById('migaja').innerHTML = l.tipo === 'portada'
    ? 'Fundamentos de Programación con JavaScript'
    : `Semana 1 · <b>${l.titulo}</b>`;

  document.title = (l.tipo === 'portada' ? '' : l.titulo + ' · ') + 'Hilo y Etiqueta';
  window.scrollTo(0, 0);
  cerrarIndice();
  pintarProgreso();
}

function cerrarIndice() {
  document.getElementById('indice').classList.remove('abierto');
  document.getElementById('velo').classList.remove('viva');
}

window.addEventListener('hashchange', () => mostrar(location.hash.slice(1)));

/* ---------- Tema ---------- */

const btnTema = document.getElementById('btn-tema');
const temaGuardado = (() => { try { return localStorage.getItem(CLAVE + '.tema'); } catch { return null; } })();
if (temaGuardado) document.documentElement.dataset.theme = temaGuardado;

btnTema.addEventListener('click', () => {
  const actual = document.documentElement.dataset.theme;
  const oscuroSistema = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const siguiente = actual ? (actual === 'dark' ? 'light' : 'dark') : (oscuroSistema ? 'light' : 'dark');
  document.documentElement.dataset.theme = siguiente;
  try { localStorage.setItem(CLAVE + '.tema', siguiente); } catch {}
});

/* ---------- Menú móvil ---------- */

document.getElementById('btn-menu').addEventListener('click', () => {
  document.getElementById('indice').classList.toggle('abierto');
  document.getElementById('velo').classList.toggle('viva');
});
document.getElementById('velo').addEventListener('click', cerrarIndice);

/* ---------- Arranque ---------- */

construirIndice();
mostrar(location.hash.slice(1));
