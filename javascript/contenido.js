/* Contenido del curso — Semana 1
   Cada lección: { id, titulo, tipo, resumen, html }
   Los ejercicios se declaran aparte y se inyectan por id. */

const LECCIONES = [

/* ============================================================ 0 ========= */
{
  id: 'portada',
  titulo: 'Empezar aquí',
  tipo: 'portada',
  resumen: 'Cómo usar esto',
  html: `
<div class="portada">
  <p class="eyebrow" style="margin-top:0">Fundamentos de programación · Semana 1</p>
  <h1 class="lema">Una variable no es una caja.<br>Es una <i>etiqueta</i> atada a un valor.</h1>
  <p class="bajada">Casi todos los cursos empiezan enseñándote a escribir código. Este empieza enseñándote a <strong>ver</strong> lo que el código hace por dentro. Si construyes bien esa imagen mental desde el principio, el resto de JavaScript deja de parecer magia.</p>

  <p>No necesitas instalar nada. Cada ejercicio se escribe y se ejecuta aquí mismo, en esta página, y te dice si acertaste.</p>

  <div class="nota">
    <span class="rotulo">Cómo está armado</span>
    <p>Las lecciones se leen en orden. Cada bloque de teoría termina en una tanda de ejercicios que usa exactamente lo que acabas de leer. Si algo no te cierra, los recuadros <strong>«Para profundizar»</strong> tienen el detalle fino — puedes ignorarlos en la primera pasada y volver después.</p>
  </div>

  <h2>Las doce lecciones</h2>
  <div class="tarjetas-mapa" id="mapa-portada"></div>

  <h2>Antes de empezar</h2>
  <p>Dos advertencias que te van a ahorrar frustración:</p>
  <p><strong>Nadie entiende esto a la primera.</strong> Ni yo, ni tu profesor, ni la persona que escribió JavaScript. Se entiende releyendo y equivocándose. Los ejercicios están para que te equivoques aquí, donde no rompes nada.</p>
  <p><strong>Escribe el código, no lo copies.</strong> Suena a consejo de abuela pero es real: teclear <code>let precio = 300</code> con tus dedos activa algo que leerlo no activa. Los ejercicios tienen botón de «ver solución» — úsalo <em>después</em> de intentarlo, no antes.</p>
</div>`
},

/* ============================================================ 1 ========= */
{
  id: 'intro',
  titulo: 'Introducción a JavaScript',
  tipo: 'teoria',
  resumen: 'Qué es, de dónde salió, dónde corre',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 1 · Teoría</p>
<h1>Introducción a JavaScript</h1>
<p class="bajada">Antes de escribir una línea conviene saber qué estás usando y por qué es como es. JavaScript tiene rarezas, y casi todas se explican por su historia.</p>

<h2>Qué es un lenguaje de programación</h2>
<p>Una computadora no entiende español. Entiende impulsos eléctricos que representan unos y ceros. Escribir directamente en unos y ceros es posible pero insoportable, así que inventamos lenguajes intermedios: tú escribes algo parecido al inglés, y un programa traduce eso a lo que la máquina entiende.</p>
<p>JavaScript es uno de esos lenguajes. Escribes instrucciones en texto, y un programa llamado <strong>motor</strong> las lee y las ejecuta.</p>

<dl class="termino">
  <dt>motor</dt>
  <dd>El programa que lee tu JavaScript y lo ejecuta. Chrome usa uno llamado V8; Firefox usa SpiderMonkey.</dd>
  <p class="en">En inglés: <b>engine</b>. Lo verás escrito así en casi toda la documentación.</p>
</dl>

<h2>De dónde salió (y por qué importa)</h2>
<p>En 1995 Netscape necesitaba que las páginas web pudieran hacer algo más que quedarse quietas. Le encargaron el lenguaje a Brendan Eich y le dieron <strong>diez días</strong>.</p>
<p>Diez días. Ese dato explica muchas de las rarezas que vas a encontrar más adelante — por ejemplo, por qué <code>typeof null</code> devuelve <code>"object"</code>, que es un error reconocido que nunca se pudo arreglar porque hubiera roto media internet.</p>

<div class="nota ojo">
  <span class="rotulo">Ojo con el nombre</span>
  <p><strong>JavaScript no tiene nada que ver con Java.</strong> Son lenguajes distintos, de empresas distintas, para cosas distintas. El nombre fue una jugada de marketing: Java estaba de moda en 1995 y Netscape quiso aprovechar el tirón. Es como si un refresco se llamara «Agua-Cola» para venderse mejor.</p>
</div>

<h2>Dónde se ejecuta</h2>
<p>Al principio JavaScript solo corría dentro del navegador. Hoy corre en dos sitios:</p>

<div class="tabla-envoltorio">
<table>
  <tr><th>Dónde</th><th>Para qué sirve</th><th>Ejemplo en una app real</th></tr>
  <tr>
    <td><strong>Navegador</strong><br><span style="color:var(--tinta-suave);font-size:13px">Chrome, Safari, Firefox</span></td>
    <td>Reaccionar a lo que hace la persona: clics, formularios, mover cosas en pantalla.</td>
    <td>Haces clic en un mapa y se abre una tarjeta con el precio.</td>
  </tr>
  <tr>
    <td><strong>Servidor</strong><br><span style="color:var(--tinta-suave);font-size:13px">con Node.js</span></td>
    <td>Guardar datos, hablar con la base de datos, atender peticiones.</td>
    <td>Buscar en la base de datos todos los departamentos de un distrito.</td>
  </tr>
</table>
</div>

<p>El mismo lenguaje en los dos lados. Eso es parte de por qué JavaScript se volvió tan popular: aprendes una cosa y sirve en ambos.</p>

<h2>Tu primera instrucción</h2>
<p>La instrucción que más vas a usar mientras aprendes es <code>console.log()</code>. No hace nada visible para el usuario final — sirve para que <em>tú</em> veas qué está pasando dentro del programa.</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"Hola"</span>);
<span class="c">// muestra: Hola</span></code></pre>

<p>Léelo por partes: <code>console</code> es la consola (el panel donde aparecen los mensajes), <code>log</code> significa «registrar», y lo que va entre paréntesis es lo que quieres mostrar. El punto y coma al final marca dónde termina la instrucción.</p>

<div class="nota">
  <span class="rotulo">Las comillas</span>
  <p>El texto siempre va entre comillas. <code>"Hola"</code> con comillas es la palabra Hola. <code>Hola</code> sin comillas sería el nombre de una variable — y si no existe, el programa se rompe. Esta distinción confunde al principio y es la fuente de la mitad de los errores de la primera semana.</p>
</div>

<details class="hondo">
  <summary>Para profundizar: JavaScript vs. ECMAScript</summary>
  <div class="hondo-cuerpo">
    <p>Vas a ver el nombre <strong>ECMAScript</strong> (o ES6, ES2015, ES2020…) por todos lados y es razonable confundirse.</p>
    <p>ECMAScript es el <em>estándar</em>: el documento que define cómo debe comportarse el lenguaje. JavaScript es la <em>implementación</em> de ese estándar. La analogía habitual: ECMAScript es la receta escrita, JavaScript es el pastel.</p>
    <p>Desde 2015 sale una versión al año, y por eso se numeran por año (ES2015, ES2016…). «ES6» es el nombre viejo de ES2015, la versión que trajo <code>let</code>, <code>const</code> y las funciones flecha — el salto más grande que ha dado el lenguaje. Cuando alguien dice «JavaScript moderno» normalmente se refiere a ES2015 en adelante.</p>
  </div>
</details>`
},

/* ============================================================ 2 ========= */
{
  id: 'modelo',
  titulo: 'Construyendo un Modelo Mental',
  tipo: 'teoria',
  resumen: 'El universo de valores',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 2 · Teoría</p>
<h1>Construyendo un Modelo Mental</h1>
<p class="bajada">Esta es la lección más importante de la semana. Si la entiendes bien, las cuatro siguientes se vuelven casi obvias. Si la salteas, vas a estar memorizando reglas sueltas todo el curso.</p>

<h2>El problema de aprender a punta de reglas</h2>
<p>Mucha gente aprende programación memorizando: «para comparar uso tres iguales», «los objetos se copian raro», «esto da <code>NaN</code>». Funciona hasta que aparece un caso que no estaba en la lista, y ahí no tienes de dónde agarrarte.</p>
<p>La alternativa es construir un <strong>modelo mental</strong>: una imagen de qué está pasando dentro del programa. Con un buen modelo, no memorizas la respuesta — la <em>deduces</em>.</p>

<dl class="termino">
  <dt>modelo mental</dt>
  <dd>La imagen que tienes en la cabeza de cómo funciona algo por dentro. No tiene que ser exacta al detalle; tiene que predecir bien.</dd>
  <p class="en">En inglés: <b>mental model</b>.</p>
</dl>

<h2>El universo de los valores</h2>
<p>Imagina que tu programa vive en un espacio. Flotando en ese espacio hay <strong>valores</strong>: el número <code>2</code>, el texto <code>"hola"</code>, el valor <code>true</code>. Están ahí, existen, y tú no los creas ni los destruyes.</p>

<figure class="escena">
  <svg viewBox="0 0 560 190" role="img" aria-label="Valores flotando en un espacio: el número 2, el texto hola, y true">
    <rect x="6" y="6" width="548" height="178" rx="12" fill="none" stroke="var(--linea-firme)" stroke-dasharray="5 5"/>
    <text x="20" y="26" class="sv-cap">el universo de valores</text>
    <g>
      <rect x="72" y="62" width="88" height="46" rx="9" class="sv-caja-v"/>
      <text x="116" y="91" text-anchor="middle" class="sv-val">2</text>
    </g>
    <g>
      <rect x="222" y="52" width="118" height="46" rx="9" class="sv-caja-v"/>
      <text x="281" y="81" text-anchor="middle" class="sv-val">"hola"</text>
    </g>
    <g>
      <rect x="398" y="76" width="98" height="46" rx="9" class="sv-caja-v"/>
      <text x="447" y="105" text-anchor="middle" class="sv-val">true</text>
    </g>
  </svg>
  <figcaption>Los valores simplemente <em>existen</em>. No los fabricas: los señalas.</figcaption>
</figure>

<p>Ahora la parte que cambia todo. Cuando escribes esto:</p>

<pre class="bloque"><code><span class="k">let</span> numero = <span class="nm">2</span>;</code></pre>

<p>No estás metiendo el 2 dentro de una caja llamada <code>numero</code>. Estás poniéndole al 2 una <strong>etiqueta</strong> que dice «numero», atada con un hilo.</p>

<figure class="escena">
  <svg viewBox="0 0 560 150" role="img" aria-label="La etiqueta numero conectada por un hilo al valor 2">
    <g>
      <rect x="52" y="52" width="118" height="44" rx="9" class="sv-caja-e"/>
      <text x="111" y="80" text-anchor="middle" class="sv-etq">numero</text>
    </g>
    <path d="M 176 74 L 372 74" class="sv-hilo"/>
    <polygon points="372,74 362,69 362,79" class="sv-punta"/>
    <g>
      <rect x="382" y="52" width="88" height="44" rx="9" class="sv-caja-v"/>
      <text x="426" y="80" text-anchor="middle" class="sv-val">2</text>
    </g>
    <text x="240" y="106" class="sv-cap">apunta a</text>
  </svg>
  <figcaption><code>numero</code> no contiene el 2. <strong>Apunta</strong> al 2.</figcaption>
</figure>

<div class="nota analogia">
  <span class="rotulo">La analogía</span>
  <p>Piensa en el cielo de noche. Las estrellas están ahí, siempre estuvieron. Tú no fabricas estrellas: les pones nombre. Si le pones «Estrella Polar» a una y después decides que ese nombre se lo das a otra, la primera estrella no desaparece ni se transforma — simplemente ya no la llamas así.</p>
  <p>Los valores son las estrellas. Las variables son los nombres que les pones.</p>
</div>

<h2>Por qué esta imagen es mejor que la caja</h2>
<p>La metáfora de la caja («una variable es una cajita donde guardas cosas») se enseña mucho y funciona un rato, pero se rompe apenas llegas a objetos. Mira:</p>

<pre class="bloque"><code><span class="k">let</span> a = { <span class="fn">nombre</span>: <span class="s">"Miriam"</span> };
<span class="k">let</span> b = a;

b.<span class="fn">nombre</span> = <span class="s">"Ana"</span>;

<span class="fn">console</span>.<span class="fn">log</span>(a.<span class="fn">nombre</span>);
<span class="c">// muestra: Ana   ← ¿¡por qué!?</span></code></pre>

<p>Con el modelo de la caja esto es inexplicable: si <code>a</code> y <code>b</code> son cajas separadas, cambiar una no debería tocar la otra.</p>
<p>Con el modelo de las etiquetas es evidente: hay <strong>un solo objeto</strong> flotando ahí, y le colgaste <strong>dos etiquetas</strong>. Tocas el objeto desde cualquiera de las dos y es el mismo objeto.</p>

<figure class="escena">
  <svg viewBox="0 0 560 176" role="img" aria-label="Dos etiquetas a y b apuntando al mismo objeto">
    <g>
      <rect x="42" y="34" width="72" height="42" rx="9" class="sv-caja-e"/>
      <text x="78" y="61" text-anchor="middle" class="sv-etq">a</text>
    </g>
    <g>
      <rect x="42" y="104" width="72" height="42" rx="9" class="sv-caja-e"/>
      <text x="78" y="131" text-anchor="middle" class="sv-etq">b</text>
    </g>
    <path d="M 120 55 C 210 55, 210 88, 316 88" class="sv-hilo"/>
    <path d="M 120 125 C 210 125, 210 88, 316 88" class="sv-hilo"/>
    <polygon points="322,88 311,83 311,93" class="sv-punta"/>
    <g>
      <rect x="326" y="62" width="196" height="52" rx="9" class="sv-caja-v"/>
      <text x="424" y="94" text-anchor="middle" class="sv-val">{ nombre: "Ana" }</text>
    </g>
  </svg>
  <figcaption>Un objeto, dos etiquetas. Por eso cambiar <code>b</code> se ve desde <code>a</code>.</figcaption>
</figure>

<p>No te preocupes si esto todavía te marea — hay una lección entera sobre ello (Mutaciones). Lo que importa ahora es que te quedes con la imagen: <strong>etiquetas atadas a valores</strong>.</p>

<h2>Las tres preguntas</h2>
<p>Cada vez que leas una línea de código que no entiendas, hazte estas tres preguntas. Sirven para todo lo que viene:</p>
<ol>
  <li><strong>¿Qué valores existen ahora mismo</strong> en el universo?</li>
  <li><strong>¿Qué etiquetas hay</strong> y a qué valor apunta cada una?</li>
  <li><strong>¿Esta línea crea un valor nuevo, o mueve una etiqueta</strong> a otro valor?</li>
</ol>

<details class="hondo">
  <summary>Para profundizar: de dónde viene este enfoque</summary>
  <div class="hondo-cuerpo">
    <p>Esta forma de enseñar JavaScript viene de <strong>Just JavaScript</strong>, un curso de Dan Abramov (uno de los creadores de Redux y del equipo de React). Su tesis es que la mayoría de los bugs de JavaScript no vienen de no saber la sintaxis, sino de tener un modelo mental equivocado de lo que pasa en memoria.</p>
    <p>Técnicamente lo que estás construyendo es una intuición de <em>referencias</em> frente a <em>valores primitivos</em>. En un lenguaje como C manejarías punteros a memoria explícitamente; JavaScript te oculta eso, lo cual es cómodo pero deja el hueco mental que estas lecciones vienen a llenar.</p>
    <p>Un matiz honesto: el motor de verdad sí <em>copia</em> los números en memoria en lugar de apuntarlos, por eficiencia. Pero como los números no se pueden modificar, el resultado observable es idéntico al del modelo de las etiquetas. El modelo es una simplificación que predice correctamente — y eso es todo lo que le pedimos a un modelo mental.</p>
  </div>
</details>`
},

/* ============================================================ 3 ========= */
{
  id: 'variables',
  titulo: 'Variables',
  tipo: 'teoria',
  resumen: 'let, const y mover etiquetas',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 3 · Teoría</p>
<h1>Variables</h1>
<p class="bajada">Una variable es un nombre que apunta a un valor. Ya tienes la imagen; ahora la sintaxis y las reglas de cuándo usar cada palabra.</p>

<h2>Declarar</h2>
<p>Crear una variable se llama <strong>declararla</strong>. Se hace con <code>let</code> o con <code>const</code>:</p>

<pre class="bloque"><code><span class="k">let</span> precio = <span class="nm">300</span>;
<span class="k">const</span> ciudad = <span class="s">"Lima"</span>;</code></pre>

<p>Tres partes: la palabra que declara (<code>let</code>/<code>const</code>), el nombre que eliges tú, y el valor al que apunta.</p>

<dl class="termino">
  <dt>declarar</dt>
  <dd>Crear una variable por primera vez, anunciando que ese nombre existe.</dd>
  <dt>asignar</dt>
  <dd>Apuntar la variable a un valor, con el signo <code>=</code>.</dd>
  <p class="en">En inglés: <b>declare</b> y <b>assign</b>. El <code>=</code> se lee «asignación», no «igual».</p>
</dl>

<div class="nota ojo">
  <span class="rotulo">El signo igual miente</span>
  <p>En matemáticas <code>=</code> significa «es igual a». En programación significa <strong>«apunta a»</strong>. Es una flecha, no una balanza. Por eso <code>x = x + 1</code> es perfectamente normal aquí (toma el valor de x, súmale 1, y apunta x al resultado) aunque en matemáticas sería absurdo.</p>
</div>

<h2>let: la etiqueta se puede mover</h2>
<p>Con <code>let</code>, puedes reapuntar la variable a otro valor cuando quieras:</p>

<pre class="bloque"><code><span class="k">let</span> precio = <span class="nm">300</span>;
precio = <span class="nm">450</span>;

<span class="fn">console</span>.<span class="fn">log</span>(precio);
<span class="c">// muestra: 450</span></code></pre>

<p>Fíjate en un detalle: en la segunda línea no repites <code>let</code>. <code>let</code> es para crear la variable; una vez creada, solo escribes el nombre.</p>

<p>Y con el modelo mental: el 300 <strong>no se transformó</strong> en 450. El 300 sigue existiendo en el universo de valores. Lo que pasó es que moviste el hilo de la etiqueta <code>precio</code> desde el 300 hasta el 450.</p>

<figure class="escena">
  <svg viewBox="0 0 560 186" role="img" aria-label="La etiqueta precio se mueve del valor 300 al valor 450">
    <g opacity=".38">
      <rect x="352" y="26" width="94" height="42" rx="9" class="sv-caja-v"/>
      <text x="399" y="53" text-anchor="middle" class="sv-val">300</text>
    </g>
    <path d="M 172 78 C 250 78, 268 50, 344 48" class="sv-hilo" stroke-dasharray="4 4" opacity=".38"/>
    <g>
      <rect x="52" y="56" width="118" height="44" rx="9" class="sv-caja-e"/>
      <text x="111" y="84" text-anchor="middle" class="sv-etq">precio</text>
    </g>
    <path d="M 176 82 C 254 82, 268 118, 344 120" class="sv-hilo"/>
    <polygon points="350,120 339,115 339,125" class="sv-punta"/>
    <g>
      <rect x="352" y="98" width="94" height="42" rx="9" class="sv-caja-v"/>
      <text x="399" y="125" text-anchor="middle" class="sv-val">450</text>
    </g>
    <text x="196" y="164" class="sv-cap">el 300 sigue existiendo — solo dejaste de señalarlo</text>
  </svg>
  <figcaption>Reasignar mueve el hilo. No modifica el valor viejo.</figcaption>
</figure>

<h2>const: la etiqueta queda clavada</h2>
<p>Con <code>const</code>, una vez que apuntas la variable ya no puedes reapuntarla:</p>

<pre class="bloque"><code><span class="k">const</span> ciudad = <span class="s">"Lima"</span>;
ciudad = <span class="s">"Cusco"</span>;
<span class="c">// TypeError: Assignment to constant variable.</span></code></pre>

<p>Ese error es <em>bueno</em>. Te está avisando de que intentaste cambiar algo que declaraste como fijo — probablemente sin querer.</p>

<div class="nota">
  <span class="rotulo">Cuál usar</span>
  <p>La regla que sigue casi todo el mundo hoy: <strong>usa <code>const</code> por defecto</strong>, y cambia a <code>let</code> solo cuando de verdad necesites reasignar. Así, al leer <code>const</code> sabes de un vistazo que esa variable no va a cambiar bajo tus pies, y el código se vuelve más fácil de seguir.</p>
</div>

<h2>Una trampa importante de const</h2>
<p><code>const</code> clava <strong>la etiqueta</strong>, no el valor. Si el valor es un objeto, el objeto sí se puede modificar:</p>

<pre class="bloque"><code><span class="k">const</span> persona = { <span class="fn">nombre</span>: <span class="s">"Miriam"</span> };

persona.<span class="fn">nombre</span> = <span class="s">"Ana"</span>;   <span class="c">// ✓ permitido</span>
persona = { <span class="fn">nombre</span>: <span class="s">"Ana"</span> }; <span class="c">// ✗ TypeError</span></code></pre>

<p>Otra vez el modelo mental resuelve la confusión: <code>const</code> impide <strong>mover el hilo</strong> a otro valor. Lo que le hagas al valor del otro extremo del hilo es asunto aparte.</p>

<h2>Nombrar bien</h2>
<p>Los nombres son para los humanos — la máquina no los lee. Reglas de la casa:</p>

<div class="tabla-envoltorio">
<table>
  <tr><th>Regla</th><th>Mal</th><th>Bien</th></tr>
  <tr><td>Que diga qué contiene</td><td><code>let x = 300</code></td><td><code>let precio = 300</code></td></tr>
  <tr><td>camelCase si son varias palabras</td><td><code>let precio_total</code></td><td><code>let precioTotal</code></td></tr>
  <tr><td>Sin empezar por número</td><td><code>let 2precio</code></td><td><code>let precio2</code></td></tr>
  <tr><td>Sin espacios ni guiones</td><td><code>let precio-total</code></td><td><code>let precioTotal</code></td></tr>
  <tr><td>Distinguen mayúsculas</td><td colspan="2"><code>precio</code> y <code>Precio</code> son <strong>dos variables distintas</strong></td></tr>
</table>
</div>

<dl class="termino">
  <dt>camelCase</dt>
  <dd>Escribir varias palabras juntas con mayúscula inicial en cada una menos la primera: <code>precioTotal</code>, <code>fechaDeIngreso</code>. Se llama así porque las mayúsculas parecen jorobas de camello.</dd>
</dl>

<details class="hondo">
  <summary>Para profundizar: var, y por qué ya no se usa</summary>
  <div class="hondo-cuerpo">
    <p>Antes de 2015 solo existía <code>var</code>. Vas a verla en código antiguo y en tutoriales viejos de YouTube. Tiene dos comportamientos que causaban bugs difíciles de encontrar:</p>
    <p><strong>1. Ignora los bloques.</strong> Una variable declarada con <code>var</code> dentro de un <code>if</code> se filtra fuera del <code>if</code> y sigue existiendo. Con <code>let</code> y <code>const</code>, la variable vive solo dentro de las llaves donde nació.</p>
    <p><strong>2. Hoisting silencioso.</strong> Puedes usar una variable <code>var</code> <em>antes</em> de declararla, y en lugar de darte un error te da <code>undefined</code> — que es mucho peor, porque el programa sigue corriendo con un valor incorrecto en lugar de detenerse. Con <code>let</code> y <code>const</code> obtienes un error claro que te dice exactamente qué pasó.</p>
    <p>Regla práctica: no escribas <code>var</code> en código nuevo. Reconócela cuando la veas y ya.</p>
  </div>
</details>`
},

/* ============================================================ 4 ========= */
{
  id: 'primitivos',
  titulo: 'Tipos de Datos Primitivos',
  tipo: 'teoria',
  resumen: 'Los siete valores que no se pueden romper',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 4 · Teoría</p>
<h1>Tipos de Datos Primitivos</h1>
<p class="bajada">JavaScript tiene nueve tipos de valores. Siete son primitivos y comparten una propiedad clave: <strong>no se pueden modificar</strong>. Entender eso ahorra muchísimos dolores de cabeza después.</p>

<h2>Los siete primitivos</h2>

<div class="tabla-envoltorio">
<table>
  <tr><th>Tipo</th><th>Qué guarda</th><th>Ejemplos</th></tr>
  <tr><td><code>string</code></td><td>Texto</td><td><code>"hola"</code> <code>'Lima'</code> <code>""</code></td></tr>
  <tr><td><code>number</code></td><td>Números, con o sin decimales</td><td><code>42</code> <code>-7</code> <code>3.14</code></td></tr>
  <tr><td><code>boolean</code></td><td>Verdadero o falso, nada más</td><td><code>true</code> <code>false</code></td></tr>
  <tr><td><code>undefined</code></td><td>«Todavía no tiene valor»</td><td><code>undefined</code></td></tr>
  <tr><td><code>null</code></td><td>«Vacío a propósito»</td><td><code>null</code></td></tr>
  <tr><td><code>bigint</code></td><td>Números enormes <span style="color:var(--tinta-suave)">(raro)</span></td><td><code>9007199254740993n</code></td></tr>
  <tr><td><code>symbol</code></td><td>Identificadores únicos <span style="color:var(--tinta-suave)">(raro)</span></td><td><code>Symbol("id")</code></td></tr>
</table>
</div>

<p>Los dos últimos casi no los vas a usar este año. Concéntrate en los cinco primeros.</p>

<h2>Cómo preguntar de qué tipo es algo</h2>
<p>Con <code>typeof</code>:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> <span class="s">"hola"</span>);   <span class="c">// "string"</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> <span class="nm">42</span>);       <span class="c">// "number"</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> <span class="k">true</span>);     <span class="c">// "boolean"</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> <span class="k">undefined</span>);<span class="c">// "undefined"</span></code></pre>

<div class="nota ojo">
  <span class="rotulo">El bug de 1995</span>
  <p><code>typeof null</code> devuelve <code>"object"</code>, no <code>"null"</code>.</p>
  <p>Es un error de la primera implementación, de los diez días de Brendan Eich. Se detectó pronto, pero para cuando quisieron arreglarlo ya había tanto código dependiendo de ese comportamiento que corregirlo hubiera roto miles de sitios web. Así que ahí sigue, treinta años después. Memorízalo: es la excepción más famosa del lenguaje.</p>
</div>

<h2>undefined y null: el hueco y el vacío</h2>
<p>Los dos significan «aquí no hay nada», pero cuentan historias distintas:</p>

<div class="tabla-envoltorio">
<table>
  <tr><th></th><th><code>undefined</code></th><th><code>null</code></th></tr>
  <tr><td><strong>Quién lo pone</strong></td><td>JavaScript, solo</td><td>Tú, a propósito</td></tr>
  <tr><td><strong>Qué significa</strong></td><td>«Nadie le ha dado valor todavía»</td><td>«Está vacío y es intencional»</td></tr>
  <tr><td><strong>Cuándo aparece</strong></td><td>Variable declarada sin asignar; propiedad que no existe</td><td>Cuando tú lo escribes</td></tr>
</table>
</div>

<pre class="bloque"><code><span class="k">let</span> precio;
<span class="fn">console</span>.<span class="fn">log</span>(precio);  <span class="c">// undefined — nunca le diste valor</span>

<span class="k">let</span> descuento = <span class="k">null</span>;
<span class="fn">console</span>.<span class="fn">log</span>(descuento); <span class="c">// null — dijiste "sin descuento", a propósito</span></code></pre>

<div class="nota analogia">
  <span class="rotulo">La analogía</span>
  <p>Un formulario en papel. La casilla «segundo apellido» <strong>en blanco</strong> es <code>undefined</code>: no sabemos si no tiene o si se le olvidó. La misma casilla con una <strong>raya</strong> trazada es <code>null</code>: alguien pasó por ahí y declaró que no aplica.</p>
</div>

<h2>Lo que hace especiales a los primitivos</h2>
<p>Aquí viene lo importante. <strong>Un valor primitivo no se puede modificar.</strong> Nunca. Por nadie.</p>
<p>El número <code>2</code> siempre será 2. No puedes ir al universo de valores y convertir el 2 en un 3. El texto <code>"hola"</code> siempre será "hola".</p>

<pre class="bloque"><code><span class="k">let</span> saludo = <span class="s">"hola"</span>;
saludo.<span class="fn">length</span> = <span class="nm">99</span>;      <span class="c">// intentas cambiarlo…</span>

<span class="fn">console</span>.<span class="fn">log</span>(saludo.<span class="fn">length</span>);
<span class="c">// muestra: 4  ← JavaScript te ignoró en silencio</span></code></pre>

<p>Y una consecuencia que sorprende a todo el mundo: los métodos de texto <strong>no cambian el texto original</strong>, devuelven uno nuevo.</p>

<pre class="bloque"><code><span class="k">let</span> nombre = <span class="s">"miriam"</span>;

nombre.<span class="fn">toUpperCase</span>();
<span class="fn">console</span>.<span class="fn">log</span>(nombre);   <span class="c">// "miriam" — sigue igual</span>

<span class="k">let</span> gritado = nombre.<span class="fn">toUpperCase</span>();
<span class="fn">console</span>.<span class="fn">log</span>(gritado);  <span class="c">// "MIRIAM" — el nuevo sí</span></code></pre>

<p>Este es un error clásico de primera semana: llamar al método y esperar que la variable cambie sola. Como el texto es inmodificable, hay que <strong>guardar el resultado</strong>.</p>

<dl class="termino">
  <dt>inmutable</dt>
  <dd>Que no se puede modificar después de creado. Los siete primitivos lo son.</dd>
  <p class="en">En inglés: <b>immutable</b>. Su opuesto, <b>mutable</b>, describe a los objetos — lección 11.</p>
</dl>

<details class="hondo">
  <summary>Para profundizar: por qué 0.1 + 0.2 no da 0.3</summary>
  <div class="hondo-cuerpo">
    <p>Prueba esto en cualquier consola de JavaScript:</p>
    <pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="nm">0.1</span> + <span class="nm">0.2</span>);
<span class="c">// 0.30000000000000004</span></code></pre>
    <p>No es un bug de JavaScript: pasa en Python, en Java y en casi todos los lenguajes. Los números decimales se guardan en binario siguiendo un estándar llamado IEEE 754, y en binario 0.1 es un decimal periódico — igual que 1/3 en decimal es 0.3333… infinito. Como la memoria es finita, se corta, y al cortar se pierde una pizca.</p>
    <p><strong>Qué hacer:</strong> nunca compares decimales con <code>===</code> directamente. Para dinero, la práctica común es trabajar en la unidad más pequeña (céntimos como enteros) y dividir solo al mostrar.</p>
  </div>
</details>

<details class="hondo">
  <summary>Para profundizar: NaN, el número que no es número</summary>
  <div class="hondo-cuerpo">
    <p><code>NaN</code> significa «Not a Number» y aparece cuando una operación matemática no tiene resultado numérico:</p>
    <pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"hola"</span> * <span class="nm">2</span>);  <span class="c">// NaN</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> <span class="nm">NaN</span>); <span class="c">// "number" (!)</span></code></pre>
    <p>Sí: el valor que representa «no es un número» es de tipo número. La lógica es que <code>NaN</code> vive en el espacio de los números aunque no corresponda a ninguno, parecido a como <code>Infinity</code> también es de tipo number.</p>
    <p>Y tiene una propiedad única en todo el lenguaje: <strong><code>NaN</code> no es igual a sí mismo.</strong> <code>NaN === NaN</code> da <code>false</code>. Para detectarlo se usa <code>Number.isNaN(valor)</code>. Volveremos a esto en la lección de igualdad.</p>
  </div>
</details>`
},

/* ============================================================ 5 ========= */
{
  id: 'objetos-funciones',
  titulo: 'Tipos de Datos: Objetos y Funciones',
  tipo: 'teoria',
  resumen: 'Los dos tipos que sí se pueden tocar',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 5 · Teoría</p>
<h1>Tipos de Datos: Objetos y Funciones</h1>
<p class="bajada">Quedan dos tipos de los nueve. Son los únicos que <strong>sí</strong> se pueden modificar, y los únicos que tú puedes crear.</p>

<h2>Objetos: agrupar datos que van juntos</h2>
<p>Un objeto junta varios datos relacionados bajo un mismo techo. En vez de esto:</p>

<pre class="bloque"><code><span class="k">let</span> depaDistrito = <span class="s">"Miraflores"</span>;
<span class="k">let</span> depaPrecio = <span class="nm">180000</span>;
<span class="k">let</span> depaCuartos = <span class="nm">2</span>;</code></pre>

<p>Esto:</p>

<pre class="bloque"><code><span class="k">const</span> depa = {
  <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>,
  <span class="fn">precio</span>: <span class="nm">180000</span>,
  <span class="fn">cuartos</span>: <span class="nm">2</span>
};</code></pre>

<p>Se escribe con llaves <code>{ }</code>. Dentro van pares de <strong>clave: valor</strong>, separados por comas.</p>

<dl class="termino">
  <dt>propiedad</dt>
  <dd>Cada par clave-valor dentro de un objeto. <code>distrito: "Miraflores"</code> es una propiedad.</dd>
  <dt>clave</dt>
  <dd>El nombre de la propiedad — la parte de la izquierda.</dd>
  <p class="en">En inglés: <b>property</b> y <b>key</b>. También verás «llave» como traducción de key.</p>
</dl>

<h2>Los objetos son valores como cualquier otro</h2>
<p>El objeto también flota en el universo de valores, y la variable le pone una etiqueta:</p>

<figure class="escena">
  <svg viewBox="0 0 560 178" role="img" aria-label="La etiqueta depa apunta a un objeto con tres propiedades">
    <g>
      <rect x="34" y="66" width="98" height="44" rx="9" class="sv-caja-e"/>
      <text x="83" y="94" text-anchor="middle" class="sv-etq">depa</text>
    </g>
    <path d="M 138 88 L 246 88" class="sv-hilo"/>
    <polygon points="252,88 241,83 241,93" class="sv-punta"/>
    <g>
      <rect x="256" y="30" width="266" height="118" rx="10" class="sv-caja-v"/>
      <text x="278" y="60" class="sv-val" style="font-size:12px">distrito: "Miraflores"</text>
      <text x="278" y="88" class="sv-val" style="font-size:12px">precio: 180000</text>
      <text x="278" y="116" class="sv-val" style="font-size:12px">cuartos: 2</text>
    </g>
  </svg>
  <figcaption>Un objeto es <em>un</em> valor, aunque tenga muchas cosas adentro.</figcaption>
</figure>

<div class="nota ojo">
  <span class="rotulo">La diferencia que lo cambia todo</span>
  <p>Los primitivos son <strong>inmutables</strong>: el 2 siempre es 2.</p>
  <p>Los objetos son <strong>mutables</strong>: puedes abrirlos y cambiarles lo de adentro, y sigue siendo el mismo objeto. Es como una casa — le cambias los muebles y sigue siendo tu casa, misma dirección.</p>
</div>

<h2>Cada objeto es único</h2>
<p>Esto sorprende siempre:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>({} === {});
<span class="c">// false</span></code></pre>

<p>Dos objetos que se ven idénticos no son el mismo objeto. Cada vez que escribes <code>{ }</code>, JavaScript <strong>crea un valor nuevo</strong> en el universo. Dos objetos vacíos son dos valores distintos que casualmente se parecen.</p>
<p>Compáralo con los primitivos, donde el 2 es <em>el</em> 2, siempre el mismo:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="nm">2</span> === <span class="nm">2</span>);       <span class="c">// true  — hay un solo 2</span>
<span class="fn">console</span>.<span class="fn">log</span>({} === {});     <span class="c">// false — hay dos objetos</span></code></pre>

<h2>Los arreglos son objetos</h2>
<p>Un arreglo es una lista ordenada. Se escribe con corchetes:</p>

<pre class="bloque"><code><span class="k">const</span> distritos = [<span class="s">"Miraflores"</span>, <span class="s">"Barranco"</span>, <span class="s">"Surco"</span>];

<span class="fn">console</span>.<span class="fn">log</span>(distritos[<span class="nm">0</span>]);      <span class="c">// "Miraflores"</span>
<span class="fn">console</span>.<span class="fn">log</span>(distritos.<span class="fn">length</span>);  <span class="c">// 3</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> distritos); <span class="c">// "object"  ← ¡es un objeto!</span></code></pre>

<p>No hay un tipo «array» aparte: técnicamente es un objeto con superpoderes para listas. Por eso <code>typeof</code> dice <code>"object"</code>.</p>

<div class="nota">
  <span class="rotulo">Se cuenta desde cero</span>
  <p>El primer elemento es el <code>[0]</code>, no el <code>[1]</code>. Es una convención heredada de lenguajes antiguos donde el índice significaba «cuántas casillas me muevo desde el inicio»: el primero está a cero casillas de distancia. Te vas a equivocar con esto muchas veces; a todo el mundo le pasa.</p>
</div>

<h2>Funciones: guardar instrucciones para después</h2>
<p>Una función es un bloque de código con nombre, que puedes ejecutar cuando quieras, las veces que quieras.</p>

<pre class="bloque"><code><span class="k">function</span> <span class="fn">saludar</span>(nombre) {
  <span class="k">return</span> <span class="s">"Hola, "</span> + nombre;
}

<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">saludar</span>(<span class="s">"Miriam"</span>));  <span class="c">// "Hola, Miriam"</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">saludar</span>(<span class="s">"Ana"</span>));     <span class="c">// "Hola, Ana"</span></code></pre>

<dl class="termino">
  <dt>parámetro</dt>
  <dd>El hueco que la función deja para recibir datos. En el ejemplo, <code>nombre</code>.</dd>
  <dt>argumento</dt>
  <dd>El valor concreto que le pasas al llamarla. En el ejemplo, <code>"Miriam"</code>.</dd>
  <dt>retornar</dt>
  <dd>Devolver un resultado con <code>return</code>. La función termina ahí mismo.</dd>
  <p class="en">En inglés: <b>parameter</b>, <b>argument</b>, <b>return</b>. Parámetro = el molde, argumento = lo que echas en el molde.</p>
</dl>

<div class="nota analogia">
  <span class="rotulo">La analogía</span>
  <p>Una función es una <strong>receta</strong>. Está escrita en el recetario y no hace nada por sí sola. Los <em>parámetros</em> son la lista de ingredientes que pide. Los <em>argumentos</em> son los ingredientes concretos que pones hoy. Lo que <code>return</code> devuelve es el plato que sale.</p>
  <p>Escribir la función = anotar la receta. Llamarla con <code>saludar("Ana")</code> = cocinarla.</p>
</div>

<h2>Las funciones también son valores</h2>
<p>Esto es de las cosas más potentes de JavaScript. Una función es un valor, así que puede guardarse en una variable, pasarse a otra función, o devolverse como resultado:</p>

<pre class="bloque"><code><span class="k">const</span> saludar = <span class="k">function</span>(nombre) {
  <span class="k">return</span> <span class="s">"Hola, "</span> + nombre;
};

<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">typeof</span> saludar);  <span class="c">// "function"</span></code></pre>

<div class="nota ojo">
  <span class="rotulo">Con paréntesis y sin paréntesis</span>
  <p><code>saludar</code> — sin paréntesis — es <strong>la función misma</strong>, la receta guardada.</p>
  <p><code>saludar("Ana")</code> — con paréntesis — es <strong>ejecutarla</strong> y quedarte con lo que devuelve.</p>
  <p>Olvidar los paréntesis es un error tan común que vale la pena repetirlo: sin ellos no pasa nada, obtienes la receta en lugar del plato.</p>
</div>

<h2>Los nueve tipos, completos</h2>

<div class="tabla-envoltorio">
<table>
  <tr><th>Tipo</th><th>Familia</th><th>¿Se puede modificar?</th></tr>
  <tr><td><code>string</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>number</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>boolean</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>undefined</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>null</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>bigint</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>symbol</code></td><td>Primitivo</td><td style="color:var(--mal)">No</td></tr>
  <tr><td><code>object</code></td><td><strong>Objeto</strong></td><td style="color:var(--bien)">Sí</td></tr>
  <tr><td><code>function</code></td><td><strong>Objeto</strong></td><td style="color:var(--bien)">Sí</td></tr>
</table>
</div>

<details class="hondo">
  <summary>Para profundizar: por qué "hola".length funciona si el texto es primitivo</summary>
  <div class="hondo-cuerpo">
    <p>Buena pregunta: si un texto es un primitivo y los primitivos no tienen propiedades, ¿cómo es que <code>"hola".length</code> devuelve 4 y <code>"hola".toUpperCase()</code> funciona?</p>
    <p>JavaScript hace un truco llamado <strong>autoboxing</strong>. En el instante en que pones un punto después de un texto, el motor crea temporalmente un objeto <code>String</code> envolviendo ese valor, le pide la propiedad, te la entrega, y tira el envoltorio a la basura.</p>
    <p>El texto original nunca se toca — sigue siendo un primitivo inmutable. Por eso <code>saludo.length = 99</code> del capítulo anterior no hace nada: le asignas la propiedad a un envoltorio temporal que se destruye inmediatamente después.</p>
  </div>
</details>`
},

/* ============================================================ 7 ========= */
{
  id: 'igualdad',
  titulo: 'Igualdad en JavaScript',
  tipo: 'teoria',
  resumen: '=== frente a ==, y por qué importa',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 7 · Teoría</p>
<h1>Igualdad en JavaScript</h1>
<p class="bajada">JavaScript tiene tres formas de preguntar «¿son iguales?». Una la usarás siempre, otra casi nunca, y la tercera es para casos muy puntuales. Aquí está la diferencia y el motivo.</p>

<h2>=== la igualdad estricta</h2>
<p>Tres iguales compara <strong>valor y tipo</strong>, sin hacer conversiones:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="nm">2</span> === <span class="nm">2</span>);       <span class="c">// true</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"2"</span> === <span class="nm">2</span>);     <span class="c">// false — texto ≠ número</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">true</span> === <span class="nm">1</span>);    <span class="c">// false</span></code></pre>

<p>Con el modelo mental es sencillo: <code>a === b</code> pregunta <strong>«¿estas dos etiquetas apuntan al mismísimo valor?»</strong>. Nada más.</p>

<figure class="escena">
  <svg viewBox="0 0 560 168" role="img" aria-label="Dos etiquetas apuntando al mismo valor 2, comparación estricta verdadera">
    <g>
      <rect x="34" y="28" width="72" height="40" rx="9" class="sv-caja-e"/>
      <text x="70" y="54" text-anchor="middle" class="sv-etq">a</text>
    </g>
    <g>
      <rect x="34" y="96" width="72" height="40" rx="9" class="sv-caja-e"/>
      <text x="70" y="122" text-anchor="middle" class="sv-etq">b</text>
    </g>
    <path d="M 112 48 C 190 48, 200 82, 288 82" class="sv-hilo"/>
    <path d="M 112 116 C 190 116, 200 82, 288 82" class="sv-hilo"/>
    <polygon points="294,82 283,77 283,87" class="sv-punta"/>
    <g>
      <rect x="298" y="60" width="80" height="44" rx="9" class="sv-caja-v"/>
      <text x="338" y="88" text-anchor="middle" class="sv-val">2</text>
    </g>
    <text x="406" y="80" class="sv-val" style="font-size:15px">a === b</text>
    <text x="406" y="102" style="fill:var(--bien);font-family:var(--mono);font-size:15px;font-weight:700">true</text>
  </svg>
  <figcaption>Mismo valor al otro extremo del hilo → <code>true</code>.</figcaption>
</figure>

<h2>== la igualdad laxa (evítala)</h2>
<p>Dos iguales intenta <strong>convertir</strong> los tipos antes de comparar. Y las reglas de conversión son un laberinto:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"2"</span> == <span class="nm">2</span>);        <span class="c">// true  — convierte el texto a número</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">true</span> == <span class="nm">1</span>);       <span class="c">// true  — true vale 1</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="s">""</span> == <span class="nm">0</span>);         <span class="c">// true  — vacío vale 0</span>
<span class="fn">console</span>.<span class="fn">log</span>([] == <span class="k">false</span>);      <span class="c">// true  — ???</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">null</span> == <span class="k">undefined</span>); <span class="c">// true</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="k">null</span> === <span class="k">undefined</span>);<span class="c">// false</span></code></pre>

<div class="nota ojo">
  <span class="rotulo">Regla de la casa</span>
  <p><strong>Usa siempre <code>===</code>.</strong> Sin excepciones mientras estés aprendiendo. Casi todos los equipos profesionales prohíben <code>==</code> con herramientas automáticas, precisamente porque produce bugs que solo aparecen con ciertos datos y son un infierno de encontrar.</p>
  <p>Lo mismo con la negación: usa <code>!==</code>, no <code>!=</code>.</p>
</div>

<h2>Objetos: la sorpresa</h2>
<p>Aquí es donde el modelo mental te salva:</p>

<pre class="bloque"><code><span class="k">const</span> a = { <span class="fn">precio</span>: <span class="nm">100</span> };
<span class="k">const</span> b = { <span class="fn">precio</span>: <span class="nm">100</span> };
<span class="k">const</span> c = a;

<span class="fn">console</span>.<span class="fn">log</span>(a === b);  <span class="c">// false</span>
<span class="fn">console</span>.<span class="fn">log</span>(a === c);  <span class="c">// true</span></code></pre>

<p><code>a</code> y <code>b</code> se ven idénticos pero son <strong>dos objetos distintos</strong> flotando en el universo — dos valores separados que casualmente tienen el mismo contenido. <code>c</code> en cambio es otra etiqueta colgada del <em>mismo</em> objeto que <code>a</code>.</p>

<figure class="escena">
  <svg viewBox="0 0 560 214" role="img" aria-label="a y c apuntan al mismo objeto, b apunta a otro objeto distinto con el mismo contenido">
    <g>
      <rect x="30" y="30" width="66" height="38" rx="9" class="sv-caja-e"/>
      <text x="63" y="55" text-anchor="middle" class="sv-etq">a</text>
    </g>
    <g>
      <rect x="30" y="88" width="66" height="38" rx="9" class="sv-caja-e"/>
      <text x="63" y="113" text-anchor="middle" class="sv-etq">c</text>
    </g>
    <g>
      <rect x="30" y="152" width="66" height="38" rx="9" class="sv-caja-e"/>
      <text x="63" y="177" text-anchor="middle" class="sv-etq">b</text>
    </g>
    <path d="M 102 49 C 170 49, 178 72, 272 72" class="sv-hilo"/>
    <path d="M 102 107 C 170 107, 178 72, 272 72" class="sv-hilo"/>
    <polygon points="278,72 267,67 267,77" class="sv-punta"/>
    <path d="M 102 171 L 272 171" class="sv-hilo"/>
    <polygon points="278,171 267,166 267,176" class="sv-punta"/>
    <g>
      <rect x="282" y="50" width="176" height="44" rx="9" class="sv-caja-v"/>
      <text x="370" y="78" text-anchor="middle" class="sv-val" style="font-size:12px">{ precio: 100 }</text>
    </g>
    <g>
      <rect x="282" y="149" width="176" height="44" rx="9" class="sv-caja-v"/>
      <text x="370" y="177" text-anchor="middle" class="sv-val" style="font-size:12px">{ precio: 100 }</text>
    </g>
    <text x="474" y="70" class="sv-cap">objeto 1</text>
    <text x="474" y="170" class="sv-cap">objeto 2</text>
  </svg>
  <figcaption><code>===</code> pregunta por <em>identidad</em>, no por parecido.</figcaption>
</figure>

<p>Dicho de otra forma: <code>===</code> no pregunta «¿tienen el mismo contenido?», pregunta <strong>«¿son el mismo?»</strong>. Como con gemelos idénticos: se ven igual, pero no son la misma persona.</p>

<h2>Object.is: la tercera</h2>
<p>Funciona como <code>===</code> salvo en dos casos raros:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(<span class="nm">NaN</span> === <span class="nm">NaN</span>);            <span class="c">// false (!)</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">Object</span>.<span class="fn">is</span>(<span class="nm">NaN</span>, <span class="nm">NaN</span>));    <span class="c">// true</span>

<span class="fn">console</span>.<span class="fn">log</span>(<span class="nm">0</span> === <span class="nm">-0</span>);                <span class="c">// true</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="fn">Object</span>.<span class="fn">is</span>(<span class="nm">0</span>, <span class="nm">-0</span>));        <span class="c">// false</span></code></pre>

<p>En la práctica casi no lo usarás. Está aquí para que sepas que existe y no te asuste si lo ves.</p>

<h2>Resumen</h2>

<div class="tabla-envoltorio">
<table>
  <tr><th>Operador</th><th>Qué hace</th><th>¿Usarlo?</th></tr>
  <tr><td><code>===</code></td><td>Compara valor y tipo, sin convertir</td><td style="color:var(--bien);font-weight:600">Siempre</td></tr>
  <tr><td><code>==</code></td><td>Convierte tipos antes de comparar</td><td style="color:var(--mal);font-weight:600">Nunca</td></tr>
  <tr><td><code>Object.is()</code></td><td>Como <code>===</code> pero afina NaN y -0</td><td>Casos muy puntuales</td></tr>
</table>
</div>

<details class="hondo">
  <summary>Para profundizar: por qué NaN no es igual a sí mismo</summary>
  <div class="hondo-cuerpo">
    <p>No es un capricho de JavaScript — viene del estándar IEEE 754, el mismo que rige los decimales, y se comporta igual en Java, C y Python.</p>
    <p>La lógica: <code>NaN</code> representa «el resultado de una operación inválida». Si <code>0/0</code> da NaN y <code>"hola" * 2</code> también da NaN, preguntar si son iguales no tiene sentido — son dos fracasos distintos, no dos instancias del mismo número. Declararlos iguales sería afirmar algo falso.</p>
    <p>Un efecto lateral curioso es que esto permite detectar NaN sin usar ninguna función:</p>
    <pre class="bloque"><code><span class="k">if</span> (valor !== valor) {
  <span class="c">// solo NaN entra aquí</span>
}</code></pre>
    <p>Funciona, pero <code>Number.isNaN(valor)</code> se lee mucho mejor. Usa esa.</p>
  </div>
</details>`
},

/* ============================================================ 9 ========= */
{
  id: 'propiedades',
  titulo: 'Propiedades de Objetos',
  tipo: 'teoria',
  resumen: 'Leer, escribir, anidar, borrar',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 9 · Teoría</p>
<h1>Propiedades de Objetos</h1>
<p class="bajada">Ya sabes qué es un objeto. Ahora, cómo se le saca y se le mete información — y qué pasa cuando pides algo que no está.</p>

<h2>Leer: las dos notaciones</h2>

<pre class="bloque"><code><span class="k">const</span> depa = {
  <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>,
  <span class="fn">precio</span>: <span class="nm">180000</span>
};

<span class="c">// notación de punto</span>
<span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">distrito</span>);      <span class="c">// "Miraflores"</span>

<span class="c">// notación de corchetes</span>
<span class="fn">console</span>.<span class="fn">log</span>(depa[<span class="s">"distrito"</span>]);   <span class="c">// "Miraflores"</span></code></pre>

<p>Hacen lo mismo. El punto es más corto y es el que usarás el 90% del tiempo.</p>

<h3>Cuándo hacen falta los corchetes</h3>
<p>Tres casos donde el punto no sirve:</p>

<pre class="bloque"><code><span class="c">// 1. la clave tiene espacios o guiones</span>
<span class="k">const</span> datos = { <span class="s">"precio total"</span>: <span class="nm">500</span> };
datos[<span class="s">"precio total"</span>];   <span class="c">// ✓</span>
datos.<span class="fn">precio</span> total;       <span class="c">// ✗ error de sintaxis</span>

<span class="c">// 2. la clave está en una variable</span>
<span class="k">const</span> campo = <span class="s">"precio"</span>;
depa[campo];              <span class="c">// ✓ lee depa.precio</span>
depa.<span class="fn">campo</span>;              <span class="c">// ✗ busca una propiedad llamada "campo"</span>

<span class="c">// 3. la clave es un número</span>
<span class="k">const</span> lista = { <span class="nm">1</span>: <span class="s">"primero"</span> };
lista[<span class="nm">1</span>];                 <span class="c">// ✓</span></code></pre>

<div class="nota ojo">
  <span class="rotulo">El caso 2 es el que más confunde</span>
  <p><code>depa.campo</code> busca literalmente una propiedad que se llame «campo».</p>
  <p><code>depa[campo]</code> mira qué hay dentro de la variable <code>campo</code> (el texto <code>"precio"</code>) y busca esa.</p>
  <p>Con el punto la clave se escribe tal cual; con corchetes se <em>calcula</em>.</p>
</div>

<h2>Escribir</h2>
<p>Se asigna igual que a una variable:</p>

<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Miraflores"</span> };

depa.<span class="fn">precio</span> = <span class="nm">180000</span>;   <span class="c">// crea la propiedad</span>
depa.<span class="fn">distrito</span> = <span class="s">"Barranco"</span>; <span class="c">// cambia la que ya estaba</span>

<span class="fn">console</span>.<span class="fn">log</span>(depa);
<span class="c">// { distrito: "Barranco", precio: 180000 }</span></code></pre>

<p>Si la propiedad no existe, se crea. Si existe, se reemplaza. No hay diferencia de sintaxis entre las dos cosas.</p>

<h2>Pedir algo que no está</h2>
<p>JavaScript no se queja — devuelve <code>undefined</code>:</p>

<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Miraflores"</span> };

<span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">piscina</span>);
<span class="c">// undefined  — no existe, pero no es un error</span></code></pre>

<p>Es cómodo y peligroso a la vez. Cómodo porque no rompe el programa; peligroso porque un simple typo pasa desapercibido:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">distrto</span>);  <span class="c">// undefined ← escribiste mal "distrito"</span></code></pre>

<p>Si algo te sale <code>undefined</code> y juras que debería tener valor, <strong>revisa la ortografía de la clave</strong>. Es la causa número uno.</p>

<h2>Objetos dentro de objetos</h2>
<p>Un valor puede ser otro objeto. Se encadenan con puntos:</p>

<pre class="bloque"><code><span class="k">const</span> depa = {
  <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>,
  <span class="fn">contacto</span>: {
    <span class="fn">nombre</span>: <span class="s">"Ana"</span>,
    <span class="fn">telefono</span>: <span class="s">"999-888-777"</span>
  }
};

<span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">contacto</span>.<span class="fn">nombre</span>);  <span class="c">// "Ana"</span></code></pre>

<figure class="escena">
  <svg viewBox="0 0 560 206" role="img" aria-label="El objeto depa contiene un hilo hacia otro objeto contacto">
    <g>
      <rect x="24" y="76" width="90" height="42" rx="9" class="sv-caja-e"/>
      <text x="69" y="103" text-anchor="middle" class="sv-etq">depa</text>
    </g>
    <path d="M 120 97 L 174 97" class="sv-hilo"/>
    <polygon points="180,97 169,92 169,102" class="sv-punta"/>
    <g>
      <rect x="184" y="56" width="164" height="86" rx="10" class="sv-caja-v"/>
      <text x="200" y="86" class="sv-val" style="font-size:11.5px">distrito: "Miraflores"</text>
      <text x="200" y="118" class="sv-val" style="font-size:11.5px">contacto:</text>
    </g>
    <path d="M 290 114 C 340 114, 340 150, 384 150" class="sv-hilo"/>
    <polygon points="390,150 379,145 379,155" class="sv-punta"/>
    <g>
      <rect x="394" y="120" width="146" height="62" rx="10" class="sv-caja-v"/>
      <text x="408" y="146" class="sv-val" style="font-size:11.5px">nombre: "Ana"</text>
      <text x="408" y="168" class="sv-val" style="font-size:11.5px">telefono: "999…"</text>
    </g>
  </svg>
  <figcaption>El objeto no «contiene» al otro: guarda un hilo que apunta a él.</figcaption>
</figure>

<div class="nota ojo">
  <span class="rotulo">Cuidado al encadenar</span>
  <p>Si un eslabón intermedio no existe, el programa <strong>sí se rompe</strong>:</p>
  <pre class="bloque" style="margin:10px 0 0"><code><span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">dueño</span>.<span class="fn">nombre</span>);
<span class="c">// TypeError: Cannot read properties of undefined</span></code></pre>
  <p style="margin-top:10px">Se lee así: <code>depa.dueño</code> dio <code>undefined</code>, y entonces pedirle <code>.nombre</code> a <code>undefined</code> revienta. Es distinto de pedir una propiedad simple que no existe.</p>
</div>

<h3>El encadenamiento opcional</h3>
<p>Para eso existe <code>?.</code> — pregunta antes de entrar:</p>

<pre class="bloque"><code><span class="fn">console</span>.<span class="fn">log</span>(depa.<span class="fn">dueño</span>?.<span class="fn">nombre</span>);
<span class="c">// undefined — sin romperse</span></code></pre>

<p>Se lee «si <code>dueño</code> existe, dame su <code>nombre</code>; si no, dame <code>undefined</code>».</p>

<h2>Borrar</h2>

<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>, <span class="fn">precio</span>: <span class="nm">180000</span> };

<span class="k">delete</span> depa.<span class="fn">precio</span>;

<span class="fn">console</span>.<span class="fn">log</span>(depa);  <span class="c">// { distrito: "Miraflores" }</span></code></pre>

<h2>Comprobar si existe</h2>
<p>Con <code>in</code>, que distingue entre «no está» y «está pero vale undefined»:</p>

<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>, <span class="fn">piscina</span>: <span class="k">undefined</span> };

<span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"distrito"</span> <span class="k">in</span> depa);  <span class="c">// true</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"piscina"</span> <span class="k">in</span> depa);   <span class="c">// true  — existe, aunque valga undefined</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="s">"cochera"</span> <span class="k">in</span> depa);   <span class="c">// false — no existe</span></code></pre>

<details class="hondo">
  <summary>Para profundizar: recorrer todas las propiedades</summary>
  <div class="hondo-cuerpo">
    <p>Cuando no sabes de antemano qué claves tiene un objeto:</p>
    <pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">distrito</span>: <span class="s">"Miraflores"</span>, <span class="fn">precio</span>: <span class="nm">180000</span> };

<span class="fn">Object</span>.<span class="fn">keys</span>(depa);    <span class="c">// ["distrito", "precio"]</span>
<span class="fn">Object</span>.<span class="fn">values</span>(depa);  <span class="c">// ["Miraflores", 180000]</span>
<span class="fn">Object</span>.<span class="fn">entries</span>(depa); <span class="c">// [["distrito","Miraflores"], ["precio",180000]]</span></code></pre>
    <p>Los tres devuelven arreglos, así que puedes recorrerlos con un bucle. <code>Object.entries</code> es especialmente útil porque te da clave y valor a la vez — lo verás mucho cuando llegues a <code>map</code> y <code>forEach</code>.</p>
  </div>
</details>`
},

/* ============================================================ 11 ======== */
{
  id: 'mutaciones',
  titulo: 'Mutaciones',
  tipo: 'teoria',
  resumen: 'Cuando cambiar algo cambia otra cosa',
  html: `
<p class="eyebrow" style="margin-top:0">Lección 11 · Teoría</p>
<h1>Mutaciones</h1>
<p class="bajada">La última lección de la semana, y la que produce los bugs más desconcertantes de todo el primer año. Aquí es donde el modelo mental que construiste rinde de verdad.</p>

<h2>Qué es mutar</h2>
<p>Mutar un objeto es <strong>cambiarle algo por dentro sin crear uno nuevo</strong>:</p>

<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">precio</span>: <span class="nm">180000</span> };

depa.<span class="fn">precio</span> = <span class="nm">200000</span>;   <span class="c">// mutación: mismo objeto, contenido distinto</span></code></pre>

<p>El objeto sigue siendo el mismo objeto en el universo de valores. Le cambiaste el interior.</p>

<dl class="termino">
  <dt>mutar</dt>
  <dd>Modificar el contenido de un objeto existente, sin crear otro.</dd>
  <dt>reasignar</dt>
  <dd>Mover la etiqueta de una variable hacia otro valor distinto.</dd>
  <p class="en">En inglés: <b>mutate</b> y <b>reassign</b>. Son cosas distintas y la confusión entre ambas causa mucho dolor.</p>
</dl>

<h2>El bug clásico</h2>
<p>Este código sorprende a todo el mundo la primera vez:</p>

<pre class="bloque"><code><span class="k">const</span> original = { <span class="fn">precio</span>: <span class="nm">180000</span> };
<span class="k">const</span> copia = original;      <span class="c">// ¿"copia"?</span>

copia.<span class="fn">precio</span> = <span class="nm">999999</span>;

<span class="fn">console</span>.<span class="fn">log</span>(original.<span class="fn">precio</span>);
<span class="c">// 999999  ← ¡el original también cambió!</span></code></pre>

<p>Con el modelo de la caja esto es brujería. Con el de las etiquetas es evidente: <code>const copia = original</code> <strong>no copió nada</strong>. Solo colgó una segunda etiqueta del mismo objeto.</p>

<figure class="escena">
  <svg viewBox="0 0 560 186" role="img" aria-label="Las etiquetas original y copia apuntan al mismo objeto">
    <g>
      <rect x="24" y="32" width="110" height="42" rx="9" class="sv-caja-e"/>
      <text x="79" y="59" text-anchor="middle" class="sv-etq" style="font-size:12px">original</text>
    </g>
    <g>
      <rect x="24" y="112" width="110" height="42" rx="9" class="sv-caja-e"/>
      <text x="79" y="139" text-anchor="middle" class="sv-etq" style="font-size:12px">copia</text>
    </g>
    <path d="M 140 53 C 232 53, 238 93, 316 93" class="sv-hilo"/>
    <path d="M 140 133 C 232 133, 238 93, 316 93" class="sv-hilo"/>
    <polygon points="322,93 311,88 311,98" class="sv-punta"/>
    <g>
      <rect x="326" y="70" width="204" height="46" rx="10" class="sv-caja-v"/>
      <text x="428" y="99" text-anchor="middle" class="sv-val" style="font-size:12px">{ precio: 999999 }</text>
    </g>
    <text x="186" y="176" class="sv-cap">un objeto · dos nombres</text>
  </svg>
  <figcaption>Asignar un objeto a otra variable nunca lo duplica.</figcaption>
</figure>

<div class="nota analogia">
  <span class="rotulo">La analogía</span>
  <p>Le das a alguien la dirección de tu casa. No le diste una casa nueva — le diste el camino a la tuya. Si pinta la sala, la sala pintada es la de tu casa.</p>
  <p>Con los objetos pasa lo mismo: pasar un objeto es pasar la dirección, no una copia del inmueble.</p>
</div>

<h2>Por qué const no lo impide</h2>
<p>Repasando lo de la lección 3, ahora con más peso:</p>

<pre class="bloque"><code><span class="k">const</span> depa = { <span class="fn">precio</span>: <span class="nm">180000</span> };

depa.<span class="fn">precio</span> = <span class="nm">200000</span>;   <span class="c">// ✓ mutar el objeto: permitido</span>
depa = { <span class="fn">precio</span>: <span class="nm">200000</span> }; <span class="c">// ✗ mover la etiqueta: TypeError</span></code></pre>

<p><code>const</code> protege el hilo, no lo que hay al final del hilo.</p>

<h2>Copiar de verdad</h2>
<p>Para obtener un objeto <strong>nuevo</strong> con el mismo contenido, se usa el operador de propagación, <code>...</code>:</p>

<pre class="bloque"><code><span class="k">const</span> original = { <span class="fn">precio</span>: <span class="nm">180000</span>, <span class="fn">distrito</span>: <span class="s">"Miraflores"</span> };
<span class="k">const</span> copia = { ...original };

copia.<span class="fn">precio</span> = <span class="nm">999999</span>;

<span class="fn">console</span>.<span class="fn">log</span>(original.<span class="fn">precio</span>);  <span class="c">// 180000 ✓ intacto</span>
<span class="fn">console</span>.<span class="fn">log</span>(copia.<span class="fn">precio</span>);     <span class="c">// 999999</span></code></pre>

<dl class="termino">
  <dt>operador de propagación</dt>
  <dd>Los tres puntos <code>...</code>. Vuelca las propiedades de un objeto dentro de otro nuevo.</dd>
  <p class="en">En inglés: <b>spread operator</b>. Lo verás casi siempre por su nombre en inglés.</p>
</dl>

<p>De paso sirve para copiar cambiando algo:</p>

<pre class="bloque"><code><span class="k">const</span> subido = { ...original, <span class="fn">precio</span>: <span class="nm">200000</span> };
<span class="c">// mismo distrito, precio nuevo, objeto nuevo</span></code></pre>

<p>Lo que viene después pisa lo anterior, así que el orden importa.</p>

<h2>El límite: la copia es superficial</h2>
<p><code>...</code> copia un solo nivel. Los objetos anidados siguen compartidos:</p>

<pre class="bloque"><code><span class="k">const</span> original = {
  <span class="fn">precio</span>: <span class="nm">180000</span>,
  <span class="fn">contacto</span>: { <span class="fn">nombre</span>: <span class="s">"Ana"</span> }
};

<span class="k">const</span> copia = { ...original };
copia.<span class="fn">contacto</span>.<span class="fn">nombre</span> = <span class="s">"Luis"</span>;

<span class="fn">console</span>.<span class="fn">log</span>(original.<span class="fn">contacto</span>.<span class="fn">nombre</span>);
<span class="c">// "Luis"  ← el anidado sí se compartió</span></code></pre>

<figure class="escena">
  <svg viewBox="0 0 560 214" role="img" aria-label="Dos objetos separados que comparten el mismo objeto contacto anidado">
    <g>
      <rect x="18" y="26" width="128" height="62" rx="10" class="sv-caja-v"/>
      <text x="32" y="50" class="sv-val" style="font-size:11px">precio: 180000</text>
      <text x="32" y="72" class="sv-val" style="font-size:11px">contacto:</text>
    </g>
    <text x="18" y="18" class="sv-cap">original</text>
    <g>
      <rect x="18" y="132" width="128" height="62" rx="10" class="sv-caja-v"/>
      <text x="32" y="156" class="sv-val" style="font-size:11px">precio: 180000</text>
      <text x="32" y="178" class="sv-val" style="font-size:11px">contacto:</text>
    </g>
    <text x="18" y="124" class="sv-cap">copia</text>
    <path d="M 120 68 C 230 68, 250 106, 336 106" class="sv-hilo"/>
    <path d="M 120 174 C 230 174, 250 106, 336 106" class="sv-hilo"/>
    <polygon points="342,106 331,101 331,111" class="sv-punta"/>
    <g>
      <rect x="346" y="82" width="182" height="48" rx="10" class="sv-caja-v"/>
      <text x="437" y="112" text-anchor="middle" class="sv-val" style="font-size:11.5px">{ nombre: "Luis" }</text>
    </g>
    <text x="352" y="152" class="sv-cap">un solo objeto contacto,</text>
    <text x="352" y="168" class="sv-cap">compartido por los dos</text>
  </svg>
  <figcaption>La copia superficial duplica el nivel de arriba y comparte lo de abajo.</figcaption>
</figure>

<dl class="termino">
  <dt>copia superficial</dt>
  <dd>Duplica solo el primer nivel; lo anidado queda compartido.</dd>
  <dt>copia profunda</dt>
  <dd>Duplica todos los niveles. Objetos completamente independientes.</dd>
  <p class="en">En inglés: <b>shallow copy</b> y <b>deep copy</b>.</p>
</dl>

<p>Para copia profunda, JavaScript moderno trae <code>structuredClone()</code>:</p>

<pre class="bloque"><code><span class="k">const</span> copia = <span class="fn">structuredClone</span>(original);
copia.<span class="fn">contacto</span>.<span class="fn">nombre</span> = <span class="s">"Luis"</span>;

<span class="fn">console</span>.<span class="fn">log</span>(original.<span class="fn">contacto</span>.<span class="fn">nombre</span>);  <span class="c">// "Ana" ✓</span></code></pre>

<h2>Arreglos: los métodos que mutan y los que no</h2>
<p>Los arreglos son objetos, así que también se mutan. Y aquí hay una trampa: unos métodos mutan y otros devuelven uno nuevo, sin ninguna pista en el nombre.</p>

<div class="tabla-envoltorio">
<table>
  <tr><th></th><th>Mutan el original</th><th>Devuelven uno nuevo</th></tr>
  <tr>
    <td><strong>Métodos</strong></td>
    <td>
      <code>push()</code> <code>pop()</code><br>
      <code>shift()</code> <code>unshift()</code><br>
      <code>splice()</code> <code>sort()</code> <code>reverse()</code>
    </td>
    <td>
      <code>map()</code> <code>filter()</code><br>
      <code>slice()</code> <code>concat()</code><br>
      <code>reduce()</code>
    </td>
  </tr>
</table>
</div>

<pre class="bloque"><code><span class="k">const</span> nums = [<span class="nm">3</span>, <span class="nm">1</span>, <span class="nm">2</span>];

nums.<span class="fn">sort</span>();
<span class="fn">console</span>.<span class="fn">log</span>(nums);   <span class="c">// [1,2,3] ← el original cambió</span>

<span class="k">const</span> otros = [<span class="nm">3</span>, <span class="nm">1</span>, <span class="nm">2</span>];
<span class="k">const</span> dobles = otros.<span class="fn">map</span>(n => n * <span class="nm">2</span>);
<span class="fn">console</span>.<span class="fn">log</span>(otros);   <span class="c">// [3,1,2] ← intacto</span>
<span class="fn">console</span>.<span class="fn">log</span>(dobles);  <span class="c">// [6,2,4]</span></code></pre>

<div class="nota ojo">
  <span class="rotulo">Truco para acordarse</span>
  <p><code>slice</code> (rebana y te da un pedazo nuevo) <strong>no</strong> muta. <code>splice</code> (con p, de «parte el original») <strong>sí</strong> muta.</p>
  <p>Se parecen tanto en el nombre que vale la pena tenerlo presente.</p>
</div>

<h2>Por qué esto importa tanto</h2>
<p>Podría parecer un detalle académico. No lo es: React —que vas a usar más adelante— <strong>no detecta las mutaciones</strong>. Compara con <code>===</code>, así que si mutas un objeto la pantalla no se actualiza aunque los datos hayan cambiado.</p>

<pre class="bloque"><code><span class="c">// ✗ React no se entera</span>
usuarios.<span class="fn">push</span>(nuevoUsuario);
<span class="fn">setUsuarios</span>(usuarios);

<span class="c">// ✓ objeto nuevo, React lo ve</span>
<span class="fn">setUsuarios</span>([...usuarios, nuevoUsuario]);</code></pre>

<p>Cuando llegues a React y algo «no se actualiza» sin razón aparente, vuelve a esta lección. Es casi siempre esto.</p>

<details class="hondo">
  <summary>Para profundizar: congelar un objeto</summary>
  <div class="hondo-cuerpo">
    <p>Si quieres que un objeto sea de verdad inmodificable:</p>
    <pre class="bloque"><code><span class="k">const</span> config = <span class="fn">Object</span>.<span class="fn">freeze</span>({ <span class="fn">api</span>: <span class="s">"https://…"</span> });

config.<span class="fn">api</span> = <span class="s">"otra"</span>;
<span class="fn">console</span>.<span class="fn">log</span>(config.<span class="fn">api</span>);  <span class="c">// "https://…" — no cambió</span></code></pre>
    <p>Dos avisos: en modo normal falla <em>en silencio</em> (en modo estricto sí lanza error), y también es superficial — los objetos anidados siguen siendo modificables.</p>
    <p>En la práctica se usa poco. La convención en los equipos es «no mutes», sostenida por disciplina y por herramientas de análisis, más que por congelar objetos.</p>
  </div>
</details>

<h2>Fin de la semana 1</h2>
<p>Recapitulando lo que ahora sabes ver:</p>
<ul>
  <li>Los valores <strong>existen</strong>; las variables les ponen etiquetas.</li>
  <li>Los primitivos <strong>no se pueden modificar</strong>, nunca.</li>
  <li>Los objetos <strong>sí</strong>, y por eso hay que tener cuidado con ellos.</li>
  <li><code>===</code> pregunta «¿es el mismo?», no «¿se parece?».</li>
  <li>Asignar un objeto <strong>nunca lo copia</strong>: cuelga otra etiqueta.</li>
</ul>
<p>Si estas cinco frases te resultan obvias en lugar de arbitrarias, la semana cumplió su propósito.</p>`
}

];
