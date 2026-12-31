/* MARAMA: menú, visor de fotos, pedido con dibujo y botón flotante */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  $('#anio').textContent = new Date().getFullYear();

  /* ---------- Menú en celular ---------- */
  const menuBoton = $('.menu-boton');
  const menu = $('#menu');
  const abrirMenu = (abierto) => {
    menuBoton.setAttribute('aria-expanded', abierto);
    menuBoton.textContent = abierto ? 'Cerrar' : 'Menú';
    menu.classList.toggle('menu--abierto', abierto);
  };
  menuBoton.addEventListener('click', () =>
    abrirMenu(menuBoton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('menu--abierto')) {
      abrirMenu(false);
      menuBoton.focus();
    }
  });

  /* ---------- Visor de fotos ---------- */
  const visor = $('.visor');
  const fotos = $$('[data-ampliar]');
  let actual = 0;
  const mostrar = (i) => {
    actual = (i + fotos.length) % fotos.length;
    const { alt } = $('img', fotos[actual]);
    const img = $('img', visor);
    img.src = fotos[actual].dataset.ampliar;
    img.alt = alt;
    $('p', visor).textContent = alt;
  };
  fotos.forEach((foto, i) => foto.addEventListener('click', () => {
    mostrar(i);
    visor.showModal();
  }));
  visor.addEventListener('click', (e) => {
    const { paso } = e.target.dataset;
    if (paso) mostrar(actual + Number(paso));
    else if (e.target === visor || 'cerrar' in e.target.dataset) visor.close();
  });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(actual - 1);
    if (e.key === 'ArrowRight') mostrar(actual + 1);
  });
  visor.addEventListener('close', () => fotos[actual].focus());

  /* ---------- Pedido: dibujo con medidas y mensaje ---------- */
  const NUMERO = '5491140543486';
  const repetir = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const entre = (v, min, max) => Math.min(max, Math.max(min, v));
  const marco = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;

  /* Cada dibujo recibe el rectángulo (x, y, w, h) en pantalla y las medidas en cm.
     Devuelve [caños gruesos, barrotes finos]. */
  const barrotes = (x, y, w, h, cm, cada = 14) => {
    const n = entre(Math.round(cm / cada), 2, 40);
    return repetir(n - 1, (i) => `M${x + (w * (i + 1)) / n} ${y}v${h}`);
  };
  const PIEZAS = {
    porton: {
      nombre: 'un portón', ancho: 300, alto: 200,
      dibujo: (x, y, w, h, cw) => {
        const hoja = w / 2 - 8;
        const una = (x0) => [
          marco(x0, y, hoja, h) + `M${x0} ${y + h * 0.62}h${hoja}`,
          barrotes(x0, y, hoja, h * 0.62, cw / 2),
        ];
        const [a, b] = [una(x), una(x + w / 2 + 8)];
        return [a[0] + b[0], a[1] + b[1]];
      },
    },
    reja: {
      nombre: 'una reja', ancho: 150, alto: 120,
      dibujo: (x, y, w, h, cw) => [
        marco(x, y, w, h),
        barrotes(x, y, w, h, cw, 12) + `M${x} ${y + h * 0.2}h${w}M${x} ${y + h * 0.8}h${w}`,
      ],
    },
    escalera: {
      nombre: 'una escalera', ancho: 260, alto: 240, rotulo: 'Largo',
      dibujo: (x, y, w, h, cw, ch) => {
        const n = entre(Math.round(ch / 18), 2, 26);
        const [dx, dy] = [w / n, h / n];
        return [
          `M${x} ${y + h}` + repetir(n, () => `v${-dy}h${dx}`) + `V${y + h}`,
          repetir(n, (i) => `M${x + dx * i + 3} ${y + h - dy * (i + 1) - 7}h${Math.max(dx - 3, 2)}`),
        ];
      },
    },
    baranda: {
      nombre: 'una baranda', ancho: 300, alto: 100, rotulo: 'Largo',
      dibujo: (x, y, w, h, cw) => {
        const n = entre(Math.round(cw / 100), 1, 8);
        return [
          `M${x} ${y}h${w}` + repetir(n + 1, (i) => `M${x + (w * i) / n} ${y}v${h}`),
          repetir(4, (i) => `M${x} ${y + (h * (i + 1)) / 5}h${w}`),
        ];
      },
    },
    estructura: {
      nombre: 'una estructura metálica', ancho: 500, alto: 280,
      dibujo: (x, y, w, h, cw) => {
        const n = entre(Math.round(cw / 80), 2, 10);
        const v = Math.min(h * 0.18, 46);
        const p = w / n;
        return [
          `M${x} ${y + h}V${y}H${x + w}V${y + h}M${x} ${y + v}H${x + w}`,
          repetir(n, (i) => (i % 2
            ? `M${x + p * i} ${y}l${p} ${v}`
            : `M${x + p * i} ${y + v}l${p} ${-v}`)),
        ];
      },
    },
    mueble: {
      nombre: 'una mesa o un mueble', ancho: 140, alto: 90,
      dibujo: (x, y, w, h) => [
        `M${x} ${y + h}V${y}H${x + w}V${y + h}M${x} ${y + h * 0.78}H${x + w}`,
        `M${x} ${y + h * 0.42}H${x + w}M${x + w / 2} ${y}V${y + h * 0.42}`,
      ],
    },
    reparacion: {
      nombre: 'una reparación', sinMedidas: true, ancho: 300, alto: 200,
      dibujo: (x, y, w, h) => {
        const bx = x + w / 2;
        return [
          marco(x, y, w, h),
          repetir(5, (i) => (i === 2 ? '' : `M${x + (w * (i + 1)) / 6} ${y}v${h}`))
            + `M${bx} ${y}v${h * 0.4}l14 12M${bx} ${y + h}v${-h * 0.42}l-12 -10`,
        ];
      },
    },
  };

  const form = $('#form-pedido');
  const enviar = $('#enviar-pedido');
  const dibujo = $('#dibujo');
  const nota = $('#nota');
  const campos = { ancho: $('#ancho'), alto: $('#alto') };
  const deslizadores = {
    ancho: $('[data-medida="ancho"] [type="range"]'),
    alto: $('[data-medida="alto"] [type="range"]'),
  };

  /* Las medidas solo se mandan si la persona las tocó */
  let tocadas = false;

  const elegida = () => form.elements.pieza.value;
  const cm = (k) => {
    const c = campos[k];
    const v = Math.round(Number(c.value));
    return v > 0 ? entre(v, Number(c.min), Number(c.max)) : null;
  };

  const cota = (x1, y1, x2, y2, texto) => {
    const horizontal = y1 === y2;
    const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
    const topes = horizontal
      ? `M${x1} ${y1 - 8}v16M${x2} ${y2 - 8}v16`
      : `M${x1 - 8} ${y1}h16M${x2 - 8} ${y2}h16`;
    const giro = horizontal ? '' : ` transform="rotate(-90 ${mx - 16} ${my})"`;
    const [tx, ty] = horizontal ? [mx, my + 32] : [mx - 16, my];
    return `<path class="cota" d="M${x1} ${y1}L${x2} ${y2}${topes}"/>`
      + `<text x="${tx}" y="${ty}" text-anchor="middle"${giro}>${texto}</text>`;
  };

  const dibujar = (animar) => {
    const p = PIEZAS[elegida()];
    const cw = p.sinMedidas ? p.ancho : cm('ancho') ?? p.ancho;
    const ch = p.sinMedidas ? p.alto : cm('alto') ?? p.alto;
    const escala = Math.min(480 / cw, 350 / ch);
    const [w, h] = [cw * escala, ch * escala];
    const x = 75 + (480 - w) / 2;
    const y = 25 + (350 - h) / 2;
    const [gruesos, finos] = p.dibujo(x, y, w, h, cw, ch);
    dibujo.innerHTML =
      `<g class="trazo"><path class="grueso" pathLength="1" d="${gruesos}"/><path class="fino" pathLength="1" d="${finos}"/></g>`
      + (p.sinMedidas ? '' : cota(x, y + h + 26, x + w, y + h + 26, `${cw} cm`) + cota(x - 28, y, x - 28, y + h, `${ch} cm`));
    dibujo.setAttribute('aria-label', p.sinMedidas
      ? 'Dibujo de una reja con un barrote roto'
      : `Dibujo de ${p.nombre} de ${cw} por ${ch} centímetros`);
    dibujo.classList.toggle('dibujando', false);
    if (animar) {
      void dibujo.getBoundingClientRect();
      dibujo.classList.add('dibujando');
    }
  };

  const armarMensaje = () => {
    const p = PIEZAS[elegida()];
    const rotulo = (p.rotulo || 'Ancho').toLowerCase();
    const medidas = p.sinMedidas || !tocadas ? [] : [
      cm('ancho') && `${rotulo} ${cm('ancho')} cm`,
      cm('alto') && `alto ${cm('alto')} cm`,
    ].filter(Boolean);
    const lineas = [`Hola, vi la página de MARAMA y quería un presupuesto para ${p.nombre}.`];
    if (nota.value.trim()) lineas.push(nota.value.trim());
    if (medidas.length) lineas.push(`Medidas aproximadas: ${medidas.join(', ')}.`);
    enviar.href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(lineas.join('\n'))}`;
  };

  const elegir = () => {
    tocadas = false;
    const p = PIEZAS[elegida()];
    $('.medidas-bloque').hidden = Boolean(p.sinMedidas);
    $('[data-medida="ancho"] [data-rotulo]').textContent = p.rotulo || 'Ancho';
    deslizadores.ancho.setAttribute('aria-label', p.rotulo || 'Ancho');
    for (const k of ['ancho', 'alto']) {
      campos[k].value = p[k];
      deslizadores[k].value = p[k];
    }
    dibujar(true);
    armarMensaje();
  };

  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('change', (e) => { if (e.target.name === 'pieza') elegir(); });
  for (const k of ['ancho', 'alto']) {
    campos[k].addEventListener('input', () => {
      tocadas = true;
      deslizadores[k].value = cm(k) ?? PIEZAS[elegida()][k];
      dibujar(); armarMensaje();
    });
    /* Al salir del campo se muestra el valor que realmente se manda */
    campos[k].addEventListener('change', () => { campos[k].value = cm(k) ?? ''; });
    deslizadores[k].addEventListener('input', () => {
      tocadas = true;
      campos[k].value = deslizadores[k].value;
      dibujar(); armarMensaje();
    });
  }
  const aviso = $('#nota-aviso');
  nota.addEventListener('input', () => { aviso.textContent = ''; armarMensaje(); });
  /* Sin idea escrita frena una vez y la pide; el segundo toque manda igual */
  enviar.addEventListener('click', (e) => {
    if (nota.value.trim() || aviso.textContent) return;
    e.preventDefault();
    aviso.textContent = 'Contanos aunque sea una línea. Si preferís hablarlo directo, tocá Enviar de nuevo.';
    nota.focus();
  });

  $$('[data-pieza]').forEach((a) => a.addEventListener('click', () => {
    form.elements.pieza.value = a.dataset.pieza;
    elegir();
  }));
  elegir();

  /* El dibujo se traza cuando la sección aparece por primera vez */
  const alVer = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { dibujar(true); alVer.disconnect(); }
  }, { threshold: 0.4 });
  alVer.observe(dibujo);

  /* ---------- Chispas ---------- */
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const lienzo = document.createElement('canvas');
  lienzo.className = 'chispas';
  lienzo.setAttribute('aria-hidden', 'true');
  document.body.append(lienzo);
  const pincel = lienzo.getContext('2d');
  let chispas = [];
  let andando = false;
  const cuadro = () => {
    pincel.clearRect(0, 0, lienzo.width, lienzo.height);
    chispas = chispas.filter((c) => (c.vida -= 0.025) > 0);
    pincel.lineWidth = 2;
    for (const c of chispas) {
      c.vy += 0.32;
      pincel.strokeStyle = `rgb(255 ${Math.round(110 + 140 * c.vida)} ${Math.round(200 * c.vida * c.vida)} / ${Math.min(1, c.vida * 1.6)})`;
      pincel.beginPath();
      pincel.moveTo(c.x, c.y);
      pincel.lineTo(c.x - c.vx * 1.8, c.y - c.vy * 1.8);
      pincel.stroke();
      c.x += c.vx;
      c.y += c.vy;
    }
    andando = chispas.length > 0;
    if (andando) requestAnimationFrame(cuadro);
  };
  const chispear = (x, y, cuantas = 10, empuje = 0) => {
    if (quieto.matches || chispas.length > 260) return;
    if (!andando) { lienzo.width = innerWidth; lienzo.height = innerHeight; }
    for (let i = 0; i < cuantas; i++) {
      const a = Math.random() * Math.PI * 2;
      const f = 2 + Math.random() * 7;
      chispas.push({ x, y, vx: Math.cos(a) * f + empuje, vy: Math.sin(a) * f - 3, vida: 0.5 + Math.random() * 0.5 });
    }
    if (!andando) { andando = true; requestAnimationFrame(cuadro); }
  };
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.boton, .opcion, .careta')) chispear(e.clientX, e.clientY, 22);
  });

  /* ---------- Máscara de soldar ---------- */
  const careta = $('.careta');
  careta.addEventListener('click', () => {
    const baja = $('.portada').classList.toggle('con-careta');
    $('span', careta).textContent = baja ? 'Subí la máscara' : 'Bajá la máscara';
    $('.portada__aviso').textContent = baja ? 'Así se ve cuando se suelda: solo el arco.' : '';
  });

  /* ---------- Cordones: se sueldan a medida que se baja ---------- */
  const cordones = $$('.cordon').map((el) => ({ el, p: 0, apagar: 0 }));
  let pedidoCuadro = false;
  const soldar = () => {
    pedidoCuadro = false;
    for (const c of cordones) {
      const y = c.el.getBoundingClientRect().top;
      /* Avanza con la bajada y no se desarma al volver */
      const p = quieto.matches ? 1 : Math.max(c.p, entre((innerHeight * 0.95 - y) / (innerHeight * 0.55), 0, 1));
      if (p === c.p) continue;
      c.p = p;
      c.el.style.setProperty('--p', p);
      if (quieto.matches || y < 0 || p === 0) continue;
      c.el.classList.add('cordon--soldando');
      clearTimeout(c.apagar);
      c.apagar = setTimeout(() => c.el.classList.remove('cordon--soldando'), p === 1 ? 60 : 220);
      chispear(p * innerWidth, y, 5, -2);
    }
  };
  cordones.forEach((c) => c.el.style.setProperty('--p', 0));
  addEventListener('scroll', () => {
    if (!pedidoCuadro) { pedidoCuadro = true; requestAnimationFrame(soldar); }
  }, { passive: true });
  soldar();

  /* ---------- Amoladora: sacar el óxido y descubrir el número ---------- */
  const placa = $('.placa');
  const oxido = $('canvas', placa);
  const tinta = oxido.getContext('2d');
  const limpiar = $('.limpiar');
  const COLS = 20;
  const FILAS = 5;
  const limpias = new Set();
  let ultimo = null;
  const textura = new Image();
  const oxidar = () => {
    if (placa.classList.contains('placa--limpia') || !textura.naturalWidth) return;
    oxido.width = placa.clientWidth;
    oxido.height = placa.clientHeight;
    limpias.clear();
    const f = Math.max(oxido.width / textura.naturalWidth, oxido.height / textura.naturalHeight);
    tinta.drawImage(textura, 0, 0, textura.naturalWidth * f, textura.naturalHeight * f);
    /* Aviso a tiza sobre el óxido: se borra junto con él */
    tinta.globalCompositeOperation = 'source-over';
    tinta.fillStyle = '#f4f1ea';
    tinta.textAlign = 'center';
    tinta.textBaseline = 'middle';
    tinta.font = `${Math.min(oxido.width / 13, 72)}px "Saira Stencil One", sans-serif`;
    tinta.fillText('← Amolá acá →', oxido.width / 2, oxido.height / 2);
    tinta.globalCompositeOperation = 'destination-out';
    tinta.lineCap = 'round';
    tinta.lineWidth = oxido.height * 0.34;
  };
  const terminar = () => {
    placa.classList.add('placa--limpia');
    limpiar.hidden = true;
  };
  const amolar = (e) => {
    const r = oxido.getBoundingClientRect();
    const [x, y] = [e.clientX - r.left, e.clientY - r.top];
    const desde = ultimo || { x, y };
    tinta.beginPath();
    tinta.moveTo(desde.x, desde.y);
    tinta.lineTo(x + 0.01, y);
    tinta.stroke();
    const pasos = Math.ceil(Math.hypot(x - desde.x, y - desde.y) / 12) || 1;
    for (let i = 1; i <= pasos; i++) {
      const cx = Math.floor(((desde.x + ((x - desde.x) * i) / pasos) / r.width) * COLS);
      const cy = Math.floor(((desde.y + ((y - desde.y) * i) / pasos) / r.height) * FILAS);
      for (const f of [cy - 1, cy, cy + 1]) {
        if (cx >= 0 && cx < COLS && f >= 0 && f < FILAS) limpias.add(f * COLS + cx);
      }
    }
    chispear(e.clientX, e.clientY, 4, Math.sign(x - desde.x) * 4);
    ultimo = { x, y };
    if (limpias.size > COLS * FILAS * 0.6) terminar();
  };
  oxido.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    oxido.setPointerCapture(e.pointerId);
    ultimo = null;
    amolar(e);
  });
  oxido.addEventListener('mousedown', (e) => e.preventDefault());
  oxido.addEventListener('pointermove', (e) => { if (e.buttons) amolar(e); });
  $('.numero').addEventListener('focus', terminar);
  limpiar.addEventListener('click', () => {
    terminar();
    $('.numero').focus();
  });
  let anchoPlaca = 0;
  new ResizeObserver(() => {
    if (placa.clientWidth !== anchoPlaca) { anchoPlaca = placa.clientWidth; oxidar(); }
  }).observe(placa);
  textura.onload = () => document.fonts.load('40px "Saira Stencil One"').then(oxidar, oxidar);
  textura.src = 'assets/web/oxido.webp';

  /* ---------- Botón flotante: solo donde no hay otro botón de WhatsApp ---------- */
  const flotante = $('.flotante');
  const tapan = new Set();
  const vigia = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => tapan[e.isIntersecting ? 'add' : 'delete'](e.target));
    flotante.classList.toggle('flotante--visible', tapan.size === 0);
  });
  ['.portada', '.pedido', '.contacto'].forEach((s) => vigia.observe($(s)));
})();
