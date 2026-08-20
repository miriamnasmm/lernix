/* Ejercicios — cada uno se ejecuta de verdad en el navegador.
   tipo 'codigo': el editor corre y una prueba revisa el resultado.
   tipo 'quiz':   opción múltiple con explicación al responder. */

const TANDAS = [

/* ===================== 6 · Tipos de datos ===================== */
{
  id: 'ej-tipos',
  titulo: 'Ejercicios: Tipos de datos',
  leccion: 6,
  intro: `<p>Seis ejercicios sobre las lecciones 3, 4 y 5. Escribe el código, dale a <strong>Ejecutar</strong> y la página te dice si pasó.</p>
  <div class="nota"><span class="rotulo">Cómo funciona</span><p>Cada ejercicio revisa tu resultado de verdad — no compara tu texto con una solución, ejecuta tu código. Eso significa que si llegas al resultado correcto por otro camino, también cuenta.</p></div>`,
  items: [

  { tipo: 'codigo',
    titulo: 'Declara tus primeras variables',
    enunciado: `Declara dos variables:
      <ul><li><code>ciudad</code> con el texto <code>"Lima"</code> — no va a cambiar, así que usa <code>const</code></li>
      <li><code>temperatura</code> con el número <code>22</code> — esta sí podría cambiar, usa <code>let</code></li></ul>`,
    inicial: '// tu código aquí\n',
    pista: 'La forma es: <code>const nombre = valor;</code> — el texto va entre comillas, el número no.',
    solucion: 'const ciudad = "Lima";\nlet temperatura = 22;',
    prueba: `
      if (typeof ciudad === 'undefined') return { ok:false, msg:'No encuentro la variable <b>ciudad</b>. ¿La declaraste?' };
      if (typeof temperatura === 'undefined') return { ok:false, msg:'Falta la variable <b>temperatura</b>.' };
      if (ciudad !== 'Lima') return { ok:false, msg:'<b>ciudad</b> debería ser el texto "Lima", pero vale ' + JSON.stringify(ciudad) + '.' };
      if (temperatura !== 22) return { ok:false, msg:'<b>temperatura</b> debería ser 22, pero vale ' + JSON.stringify(temperatura) + '.' };
      if (typeof temperatura !== 'number') return { ok:false, msg:'22 va sin comillas — si no, es texto, no número.' };
      return { ok:true, msg:'Correcto. Dos etiquetas colgadas de dos valores.' };`
  },

  { tipo: 'quiz',
    titulo: '¿Qué muestra este código?',
    enunciado: `<pre class="bloque"><code><span class="k">let</span> a = <span class="nm">10</span>;
<span class="k">let</span> b = a;
a = <span class="nm">20</span>;

<span class="fn">console</span>.<span class="fn">log</span>(b);</code></pre>`,
    opciones: [
      { txt: '<code>20</code>', ok: false, exp: 'No. Los números son primitivos e inmutables. Cuando <code>a</code> se reapuntó al 20, la etiqueta <code>b</code> se quedó donde estaba: colgada del 10.' },
      { txt: '<code>10</code>', ok: true, exp: 'Exacto. <code>let b = a</code> apuntó <code>b</code> al valor 10. Reasignar <code>a</code> movió solo el hilo de <code>a</code>; el de <code>b</code> siguió en su sitio.' },
      { txt: '<code>undefined</code>', ok: false, exp: 'No — <code>b</code> sí recibió un valor en la segunda línea.' }
    ]
  },

  { tipo: 'codigo',
    titulo: 'Averigua el tipo',
    enunciado: `Usa <code>typeof</code> para guardar en <code>tipo1</code> y <code>tipo2</code> el tipo de estos dos valores:
      <ul><li><code>tipo1</code> → el tipo del texto <code>"hola"</code></li>
      <li><code>tipo2</code> → el tipo del número <code>42</code></li></ul>`,
    inicial: 'const tipo1 = \nconst tipo2 = \n',
    pista: '<code>typeof "hola"</code> devuelve el texto <code>"string"</code>. Guárdalo tal cual.',
    solucion: 'const tipo1 = typeof "hola";\nconst tipo2 = typeof 42;',
    prueba: `
      if (typeof tipo1 === 'undefined' || typeof tipo2 === 'undefined') return { ok:false, msg:'Faltan <b>tipo1</b> o <b>tipo2</b>.' };
      if (tipo1 !== 'string') return { ok:false, msg:'<b>tipo1</b> debería ser "string" y vale ' + JSON.stringify(tipo1) + '.' };
      if (tipo2 !== 'number') return { ok:false, msg:'<b>tipo2</b> debería ser "number" y vale ' + JSON.stringify(tipo2) + '.' };
      return { ok:true, msg:'Bien. Fíjate en que typeof devuelve el nombre del tipo como texto.' };`
  },

  { tipo: 'quiz',
    titulo: 'La excepción famosa',
    enunciado: `<p>¿Qué devuelve <code>typeof null</code>?</p>`,
    opciones: [
      { txt: '<code>"null"</code>', ok: false, exp: 'Sería lo lógico, pero no. Es el bug más famoso del lenguaje.' },
      { txt: '<code>"object"</code>', ok: true, exp: 'Correcto — y es un error de 1995 que nunca se arregló porque corregirlo habría roto miles de sitios web que ya dependían de ese comportamiento.' },
      { txt: '<code>"undefined"</code>', ok: false, exp: 'No. <code>null</code> y <code>undefined</code> son valores distintos, aunque los dos signifiquen «nada».' }
    ]
  },

  { tipo: 'codigo',
    titulo: 'Tu primer objeto',
    enunciado: `Crea un objeto llamado <code>libro</code> con tres propiedades:
      <ul><li><code>titulo</code> → <code>"Rayuela"</code></li>
      <li><code>autor</code> → <code>"Cortázar"</code></li>
      <li><code>paginas</code> → <code>600</code></li></ul>`,
    inicial: 'const libro = {\n  \n};',
    pista: 'Dentro de las llaves van pares <code>clave: valor</code> separados por comas. La última coma es opcional.',
    solucion: 'const libro = {\n  titulo: "Rayuela",\n  autor: "Cortázar",\n  paginas: 600\n};',
    prueba: `
      if (typeof libro === 'undefined') return { ok:false, msg:'No encuentro el objeto <b>libro</b>.' };
      if (typeof libro !== 'object' || libro === null) return { ok:false, msg:'<b>libro</b> tiene que ser un objeto, con llaves { }.' };
      if (libro.titulo !== 'Rayuela') return { ok:false, msg:'Falta la propiedad <b>titulo</b> con el valor "Rayuela".' };
      if (libro.autor !== 'Cortázar') return { ok:false, msg:'Falta <b>autor</b> con "Cortázar" — ojo con la tilde en la á.' };
      if (libro.paginas !== 600) return { ok:false, msg:'Falta <b>paginas</b> con el número 600 (sin comillas).' };
      return { ok:true, msg:'Muy bien. Un objeto es un valor, aunque tenga tres cosas dentro.' };`
  },

  { tipo: 'codigo',
    titulo: 'Escribe una función',
    enunciado: `Escribe una función llamada <code>doble</code> que reciba un número y <strong>devuelva</strong> ese número multiplicado por dos.
      <p style="margin-top:8px">Debe cumplir: <code>doble(5)</code> → <code>10</code> · <code>doble(0)</code> → <code>0</code> · <code>doble(-3)</code> → <code>-6</code></p>`,
    inicial: 'function doble(n) {\n  \n}',
    pista: 'No basta con calcular: hay que <code>return</code> el resultado. Sin <code>return</code>, la función devuelve <code>undefined</code>.',
    solucion: 'function doble(n) {\n  return n * 2;\n}',
    prueba: `
      if (typeof doble !== 'function') return { ok:false, msg:'No encuentro una función llamada <b>doble</b>.' };
      if (doble(5) === undefined) return { ok:false, msg:'La función no devuelve nada. ¿Le falta el <code>return</code>?' };
      if (doble(5) !== 10) return { ok:false, msg:'<code>doble(5)</code> debería dar 10 y dio ' + JSON.stringify(doble(5)) + '.' };
      if (doble(0) !== 0) return { ok:false, msg:'<code>doble(0)</code> debería dar 0 y dio ' + JSON.stringify(doble(0)) + '.' };
      if (doble(-3) !== -6) return { ok:false, msg:'<code>doble(-3)</code> debería dar -6 y dio ' + JSON.stringify(doble(-3)) + '.' };
      return { ok:true, msg:'Perfecto. Escribiste la receta; ahora se puede cocinar las veces que quieras.' };`
  }
  ]
},

/* ===================== 8 · Igualdad ===================== */
{
  id: 'ej-igualdad',
  titulo: 'Ejercicios: Igualdad en JavaScript',
  leccion: 8,
  intro: `<p>Cinco ejercicios sobre <code>===</code>, <code>==</code> y la identidad de los objetos. Estos son de los que más se atragantan en las entrevistas técnicas, así que vale la pena pelearlos.</p>`,
  items: [

  { tipo: 'quiz',
    titulo: 'Estricta contra laxa',
    enunciado: `<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"5"</span> === <span class="nm">5</span>);</code></pre>`,
    opciones: [
      { txt: '<code>true</code>', ok: false, exp: 'Eso daría con <code>==</code>, que convierte el texto a número antes de comparar. Pero <code>===</code> no convierte nada.' },
      { txt: '<code>false</code>', ok: true, exp: 'Correcto. <code>===</code> compara valor <em>y</em> tipo. Un texto y un número son de tipos distintos, así que la respuesta es false sin más análisis.' }
    ]
  },

  { tipo: 'quiz',
    titulo: 'Dos objetos idénticos',
    enunciado: `<pre class="bloque"><code><span class="k">const</span> a = { <span class="fn">x</span>: <span class="nm">1</span> };
<span class="k">const</span> b = { <span class="fn">x</span>: <span class="nm">1</span> };

<span class="fn">console</span>.<span class="fn">log</span>(a === b);</code></pre>`,
    opciones: [
      { txt: '<code>true</code>, tienen el mismo contenido', ok: false, exp: 'El contenido es idéntico, pero <code>===</code> no compara contenidos en los objetos: compara <em>identidad</em>. Son dos valores distintos flotando en el universo.' },
      { txt: '<code>false</code>, son dos objetos distintos', ok: true, exp: 'Exacto. Cada vez que escribes <code>{ }</code> nace un valor nuevo. Como gemelos idénticos: se ven igual, no son la misma persona.' }
    ]
  },

  { tipo: 'codigo',
    titulo: 'Compara sin convertir',
    enunciado: `Guarda en estas tres variables el resultado de comparar con <code>===</code>:
      <ul><li><code>r1</code> → <code>10</code> con <code>10</code></li>
      <li><code>r2</code> → el texto <code>"10"</code> con el número <code>10</code></li>
      <li><code>r3</code> → <code>true</code> con <code>1</code></li></ul>
      <p style="margin-top:8px">Deduce el resultado antes de ejecutar.</p>`,
    inicial: 'const r1 = \nconst r2 = \nconst r3 = \n',
    pista: 'Escribe la comparación completa: <code>const r1 = 10 === 10;</code>. El resultado de una comparación es un booleano.',
    solucion: 'const r1 = 10 === 10;\nconst r2 = "10" === 10;\nconst r3 = true === 1;',
    prueba: `
      if (typeof r1 === 'undefined' || typeof r2 === 'undefined' || typeof r3 === 'undefined') return { ok:false, msg:'Faltan una o más variables (r1, r2, r3).' };
      if (r1 !== true) return { ok:false, msg:'<b>r1</b>: 10 === 10 es true. Guarda la comparación entera, no el resultado escrito a mano.' };
      if (r2 !== false) return { ok:false, msg:'<b>r2</b>: "10" === 10 da false, porque los tipos son distintos.' };
      if (r3 !== false) return { ok:false, msg:'<b>r3</b>: true === 1 da false. Con == daría true, pero === no convierte.' };
      return { ok:true, msg:'Correcto. Solo la primera es true: las otras dos comparan tipos distintos.' };`
  },

  { tipo: 'codigo',
    titulo: 'Compara el contenido, no la identidad',
    enunciado: `<code>===</code> no sirve para saber si dos objetos tienen lo mismo dentro. Escribe una función <code>mismoPrecio(a, b)</code> que devuelva <code>true</code> si los dos objetos tienen la <strong>misma propiedad <code>precio</code></strong>.
      <p style="margin-top:8px">Debe cumplir:<br>
      <code>mismoPrecio({precio:100}, {precio:100})</code> → <code>true</code><br>
      <code>mismoPrecio({precio:100}, {precio:200})</code> → <code>false</code></p>`,
    inicial: 'function mismoPrecio(a, b) {\n  \n}',
    pista: 'No compares <code>a === b</code> — eso mira la identidad. Compara <code>a.precio</code> con <code>b.precio</code>.',
    solucion: 'function mismoPrecio(a, b) {\n  return a.precio === b.precio;\n}',
    prueba: `
      if (typeof mismoPrecio !== 'function') return { ok:false, msg:'No encuentro la función <b>mismoPrecio</b>.' };
      if (mismoPrecio({precio:100}, {precio:100}) !== true) return { ok:false, msg:'Con dos objetos de precio 100 debería dar true. ¿Estás comparando los objetos en vez de sus propiedades?' };
      if (mismoPrecio({precio:100}, {precio:200}) !== false) return { ok:false, msg:'Con precios 100 y 200 debería dar false.' };
      if (mismoPrecio({precio:0}, {precio:0}) !== true) return { ok:false, msg:'Con dos ceros debería dar true.' };
      return { ok:true, msg:'Bien. Para comparar contenido hay que bajar hasta las propiedades.' };`
  },

  { tipo: 'quiz',
    titulo: 'El valor más raro del lenguaje',
    enunciado: `<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="nm">NaN</span> === <span class="nm">NaN</span>);</code></pre>`,
    opciones: [
      { txt: '<code>true</code>', ok: false, exp: 'Parece lo razonable, pero no. <code>NaN</code> es el único valor de JavaScript que no es igual a sí mismo.' },
      { txt: '<code>false</code>', ok: true, exp: 'Correcto, y no es capricho de JavaScript: viene del estándar IEEE 754. La idea es que <code>NaN</code> representa «operación inválida», y dos fracasos distintos no son el mismo número. Para detectarlo usa <code>Number.isNaN(valor)</code>.' }
    ]
  }
  ]
},

/* ===================== 10 · Propiedades ===================== */
{
  id: 'ej-propiedades',
  titulo: 'Ejercicios: Propiedades de objetos',
  leccion: 10,
  intro: `<p>Cinco ejercicios para leer, escribir y navegar objetos.</p>`,
  items: [

  { tipo: 'codigo',
    titulo: 'Lee una propiedad',
    enunciado: `Este objeto ya existe en el ejercicio:
      <pre class="bloque" style="margin:10px 0"><code><span class="k">const</span> depa = {
  <span class="fn">distrito</span>: <span class="s">"Barranco"</span>,
  <span class="fn">precio</span>: <span class="nm">210000</span>,
  <span class="fn">cuartos</span>: <span class="nm">3</span>
};</code></pre>
      Guarda en <code>d</code> el distrito y en <code>p</code> el precio.`,
    contexto: 'const depa = { distrito: "Barranco", precio: 210000, cuartos: 3 };',
    inicial: 'const d = \nconst p = \n',
    pista: 'Con la notación de punto: <code>depa.distrito</code>.',
    solucion: 'const d = depa.distrito;\nconst p = depa.precio;',
    prueba: `
      if (typeof d === 'undefined' || typeof p === 'undefined') return { ok:false, msg:'Faltan <b>d</b> o <b>p</b>.' };
      if (d !== 'Barranco') return { ok:false, msg:'<b>d</b> debería ser "Barranco" y vale ' + JSON.stringify(d) + '. Léelo del objeto, no lo escribas a mano.' };
      if (p !== 210000) return { ok:false, msg:'<b>p</b> debería ser 210000 y vale ' + JSON.stringify(p) + '.' };
      return { ok:true, msg:'Bien.' };`
  },

  { tipo: 'quiz',
    titulo: 'Punto contra corchetes',
    enunciado: `<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">precio</span>: <span class="nm">180000</span> };
<span class="k">const</span> campo = <span class="s">"precio"</span>;

<span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">campo</span>);</code></pre>`,
    opciones: [
      { txt: '<code>180000</code>', ok: false, exp: 'Eso daría <code>depa[campo]</code>, con corchetes. Con el punto, la clave se toma literal.' },
      { txt: '<code>undefined</code>', ok: true, exp: 'Correcto. <code>depa.campo</code> busca una propiedad llamada literalmente «campo», que no existe. Para usar el contenido de la variable hay que escribir <code>depa[campo]</code>.' },
      { txt: 'Un error', ok: false, exp: 'No. Pedir una propiedad inexistente no rompe nada: devuelve <code>undefined</code> en silencio. Eso es justo lo que lo hace peligroso.' }
    ]
  },

  { tipo: 'codigo',
    titulo: 'Agrega y modifica',
    enunciado: `Sobre este objeto:
      <pre class="bloque" style="margin:10px 0"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Surco"</span>, <span class="fn">precio</span>: <span class="nm">150000</span> };</code></pre>
      <ul><li>Cambia el <code>precio</code> a <code>165000</code></li>
      <li>Agrega una propiedad <code>moneda</code> con el valor <code>"USD"</code></li></ul>`,
    contexto: 'const depa = { distrito: "Surco", precio: 150000 };',
    inicial: '// modifica el objeto depa\n',
    pista: 'Se asigna igual que a una variable: <code>depa.precio = 165000;</code>. Si la propiedad no existe, se crea sola.',
    solucion: 'depa.precio = 165000;\ndepa.moneda = "USD";',
    prueba: `
      if (depa.precio !== 165000) return { ok:false, msg:'El <b>precio</b> debería ser 165000 y es ' + JSON.stringify(depa.precio) + '.' };
      if (depa.moneda !== 'USD') return { ok:false, msg:'Falta la propiedad <b>moneda</b> con "USD".' };
      if (depa.distrito !== 'Surco') return { ok:false, msg:'El <b>distrito</b> no había que tocarlo — ahora vale ' + JSON.stringify(depa.distrito) + '.' };
      return { ok:true, msg:'Correcto. Fíjate en que const no impidió nada de esto: mutar el objeto está permitido.' };`
  },

  { tipo: 'codigo',
    titulo: 'Navega un objeto anidado',
    enunciado: `<pre class="bloque" style="margin:10px 0"><code><span class="k">const</span> depa = {
  <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>,
  <span class="fn">contacto</span>: {
    <span class="fn">nombre</span>: <span class="s">"Ana"</span>,
    <span class="fn">telefono</span>: <span class="s">"999888777"</span>
  }
};</code></pre>
      Guarda el nombre del contacto en <code>quien</code>. Y en <code>correo</code>, guarda el correo del contacto usando <code>?.</code> para que <strong>no se rompa</strong> aunque no exista.`,
    contexto: 'const depa = { distrito: "Miraflores", contacto: { nombre: "Ana", telefono: "999888777" } };',
    inicial: 'const quien = \nconst correo = \n',
    pista: 'Se encadenan con puntos: <code>depa.contacto.nombre</code>. Para el correo, <code>depa.contacto?.correo</code>.',
    solucion: 'const quien = depa.contacto.nombre;\nconst correo = depa.contacto?.correo;',
    prueba: `
      if (quien !== 'Ana') return { ok:false, msg:'<b>quien</b> debería ser "Ana" y vale ' + JSON.stringify(quien) + '.' };
      if (correo !== undefined) return { ok:false, msg:'<b>correo</b> debería dar undefined, porque el contacto no tiene esa propiedad. Vale ' + JSON.stringify(correo) + '.' };
      return { ok:true, msg:'Bien. El ?. evita que el programa reviente cuando el camino no existe.' };`
  },

  { tipo: 'quiz',
    titulo: '¿Por qué revienta?',
    enunciado: `<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Surco"</span> };

<span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">dueño</span>.<span class="fn">nombre</span>);
<span class="c">// TypeError: Cannot read properties of undefined</span></code></pre>
    <p>¿Cuál es la causa exacta?</p>`,
    opciones: [
      { txt: 'Porque <code>depa</code> no existe', ok: false, exp: 'No, <code>depa</code> existe perfectamente — tiene su propiedad distrito.' },
      { txt: 'Porque <code>depa.dueño</code> da <code>undefined</code>, y a <code>undefined</code> no se le pueden pedir propiedades', ok: true, exp: 'Exacto. Se lee en dos pasos: <code>depa.dueño</code> devuelve undefined (sin romperse), y entonces <code>undefined.nombre</code> sí revienta. La solución es <code>depa.dueño?.nombre</code>.' },
      { txt: 'Porque falta declarar <code>nombre</code>', ok: false, exp: 'No. El problema está un eslabón antes, en <code>dueño</code>.' }
    ]
  }
  ]
},

/* ===================== 12 · Mutaciones ===================== */
{
  id: 'ej-mutaciones',
  titulo: 'Ejercicios: Mutaciones',
  leccion: 12,
  intro: `<p>Los últimos seis. Aquí es donde el modelo mental se pone a prueba de verdad.</p>`,
  items: [

  { tipo: 'quiz',
    titulo: 'La copia que no copia',
    enunciado: `<pre class="bloque"><code><span class="k">const</span> a = { <span class="fn">n</span>: <span class="nm">1</span> };
<span class="k">const</span> b = a;
b.<span class="fn">n</span> = <span class="nm">99</span>;

<span class="fn">console</span>.<span class="fn">log</span>(a.<span class="fn">n</span>);</code></pre>`,
    opciones: [
      { txt: '<code>1</code>', ok: false, exp: 'Sería así si <code>b</code> fuera una copia, pero no lo es. <code>const b = a</code> solo colgó una segunda etiqueta del mismo objeto.' },
      { txt: '<code>99</code>', ok: true, exp: 'Correcto. Hay <strong>un</strong> objeto con <strong>dos</strong> etiquetas. Tocarlo desde <code>b</code> es tocarlo desde <code>a</code> — es el mismo.' }
    ]
  },

  { tipo: 'quiz',
    titulo: '¿Cuál de estas dos falla?',
    enunciado: `<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">precio</span>: <span class="nm">100</span> };

depa.<span class="fn">precio</span> = <span class="nm">200</span>;      <span class="c">// línea A</span>
depa = { <span class="fn">precio</span>: <span class="nm">200</span> };  <span class="c">// línea B</span></code></pre>`,
    opciones: [
      { txt: 'Las dos, porque es <code>const</code>', ok: false, exp: 'No. <code>const</code> es menos estricto de lo que parece: protege la etiqueta, no el objeto.' },
      { txt: 'Solo la B', ok: true, exp: 'Exacto. La A muta el objeto (permitido). La B intenta mover la etiqueta a otro objeto, y eso es justo lo que <code>const</code> prohíbe.' },
      { txt: 'Solo la A', ok: false, exp: 'Al revés. Mutar propiedades de un objeto <code>const</code> está permitido.' },
      { txt: 'Ninguna', ok: false, exp: 'La B sí falla: <code>TypeError: Assignment to constant variable.</code>' }
    ]
  },

  { tipo: 'codigo',
    titulo: 'Copia de verdad',
    enunciado: `Crea una copia <strong>independiente</strong> de <code>original</code> llamada <code>copia</code>, y cámbiale el precio a <code>500</code>. El original debe quedar intacto en <code>100</code>.
      <pre class="bloque" style="margin:10px 0"><code><span class="k">const</span> original = { <span class="fn">precio</span>: <span class="nm">100</span>, <span class="fn">distrito</span>: <span class="s">"Surco"</span> };</code></pre>`,
    contexto: 'const original = { precio: 100, distrito: "Surco" };',
    inicial: 'const copia = \n',
    pista: 'El operador de propagación crea un objeto nuevo: <code>{ ...original }</code>. Después modifica la copia.',
    solucion: 'const copia = { ...original };\ncopia.precio = 500;',
    prueba: `
      if (typeof copia === 'undefined') return { ok:false, msg:'No encuentro <b>copia</b>.' };
      if (copia === original) return { ok:false, msg:'<b>copia</b> es el mismo objeto que original — le pusiste otra etiqueta en vez de copiarlo. Usa { ...original }.' };
      if (copia.precio !== 500) return { ok:false, msg:'El precio de <b>copia</b> debería ser 500 y es ' + JSON.stringify(copia.precio) + '.' };
      if (original.precio !== 100) return { ok:false, msg:'El <b>original</b> se contaminó: su precio ahora es ' + JSON.stringify(original.precio) + '. Debería seguir en 100.' };
      if (copia.distrito !== 'Surco') return { ok:false, msg:'La copia perdió el distrito. { ...original } trae todas las propiedades.' };
      return { ok:true, msg:'Perfecto. Dos objetos independientes en el universo de valores.' };`
  },

  { tipo: 'codigo',
    titulo: 'Sin mutar el original',
    enunciado: `Escribe <code>conDescuento(producto)</code> que devuelva un <strong>objeto nuevo</strong> con el precio a la mitad, <strong>sin tocar</strong> el que recibe.
      <p style="margin-top:8px">Debe cumplir:<br>
      <code>conDescuento({nombre:"Silla", precio:200})</code> → <code>{nombre:"Silla", precio:100}</code><br>
      …y el objeto original debe quedar con precio 200.</p>`,
    inicial: 'function conDescuento(producto) {\n  \n}',
    pista: 'Devuelve <code>{ ...producto, precio: producto.precio / 2 }</code>. Lo que va después pisa lo de antes.',
    solucion: 'function conDescuento(producto) {\n  return { ...producto, precio: producto.precio / 2 };\n}',
    prueba: `
      if (typeof conDescuento !== 'function') return { ok:false, msg:'No encuentro la función <b>conDescuento</b>.' };
      const orig = { nombre: 'Silla', precio: 200 };
      const res = conDescuento(orig);
      if (res === undefined) return { ok:false, msg:'La función no devuelve nada. ¿Falta el <code>return</code>?' };
      if (res === orig) return { ok:false, msg:'Devolviste el mismo objeto que recibiste. Hay que crear uno nuevo con { ...producto }.' };
      if (orig.precio !== 200) return { ok:false, msg:'Mutaste el original: su precio quedó en ' + JSON.stringify(orig.precio) + '. Debe seguir en 200.' };
      if (res.precio !== 100) return { ok:false, msg:'El precio del resultado debería ser 100 y es ' + JSON.stringify(res.precio) + '.' };
      if (res.nombre !== 'Silla') return { ok:false, msg:'El resultado perdió el nombre. Con { ...producto } se conservan las demás propiedades.' };
      return { ok:true, msg:'Excelente. Este patrón — copiar cambiando algo — es exactamente el que usarás en React todos los días.' };`
  },

  { tipo: 'quiz',
    titulo: 'La copia superficial',
    enunciado: `<pre class="bloque"><code><span class="k">const</span> a = { <span class="fn">datos</span>: { <span class="fn">n</span>: <span class="nm">1</span> } };
<span class="k">const</span> b = { ...a };

b.<span class="fn">datos</span>.<span class="fn">n</span> = <span class="nm">99</span>;

<span class="fn">console</span>.<span class="fn">log</span>(a.<span class="fn">datos</span>.<span class="fn">n</span>);</code></pre>`,
    opciones: [
      { txt: '<code>1</code>, porque <code>b</code> es una copia', ok: false, exp: 'Es una copia, pero <strong>superficial</strong>: solo duplicó el nivel de arriba. El objeto <code>datos</code> de adentro se quedó compartido entre los dos.' },
      { txt: '<code>99</code>, porque <code>datos</code> quedó compartido', ok: true, exp: 'Exacto. <code>{ ...a }</code> copió la <em>referencia</em> a <code>datos</code>, no el objeto <code>datos</code>. Para independizarlo del todo hace falta <code>structuredClone(a)</code>.' }
    ]
  },

  { tipo: 'codigo',
    titulo: 'Agregar a una lista sin mutarla',
    enunciado: `Escribe <code>agregar(lista, item)</code> que devuelva un <strong>arreglo nuevo</strong> con el item al final, dejando la lista original intacta.
      <p style="margin-top:8px">Debe cumplir:<br>
      <code>agregar([1,2], 3)</code> → <code>[1,2,3]</code>, y el arreglo original sigue siendo <code>[1,2]</code></p>
      <p style="margin-top:8px"><strong>Ojo:</strong> <code>push()</code> muta — no sirve aquí.</p>`,
    inicial: 'function agregar(lista, item) {\n  \n}',
    pista: 'El operador de propagación también funciona con arreglos: <code>[...lista, item]</code>.',
    solucion: 'function agregar(lista, item) {\n  return [...lista, item];\n}',
    prueba: `
      if (typeof agregar !== 'function') return { ok:false, msg:'No encuentro la función <b>agregar</b>.' };
      const base = [1, 2];
      const res = agregar(base, 3);
      if (res === undefined) return { ok:false, msg:'La función no devuelve nada. ¿Falta el <code>return</code>?' };
      if (!Array.isArray(res)) return { ok:false, msg:'Debe devolver un arreglo, y devolvió ' + JSON.stringify(res) + '.' };
      if (base.length !== 2) return { ok:false, msg:'Mutaste la lista original: ahora es ' + JSON.stringify(base) + '. ¿Usaste push()? Prueba con [...lista, item].' };
      if (res === base) return { ok:false, msg:'Devolviste el mismo arreglo. Hay que crear uno nuevo.' };
      if (JSON.stringify(res) !== '[1,2,3]') return { ok:false, msg:'Debería dar [1,2,3] y dio ' + JSON.stringify(res) + '.' };
      const r2 = agregar([], 'a');
      if (JSON.stringify(r2) !== '["a"]') return { ok:false, msg:'Con una lista vacía debería dar ["a"] y dio ' + JSON.stringify(r2) + '.' };
      return { ok:true, msg:'¡Terminaste la semana 1! Este patrón es el que evita el 90% de los bugs raros de React.' };`
  }
  ]
}

];
