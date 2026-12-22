'use strict';
// =====================================================================
//  CUCS EDICIÓN FAMILIAR: lo que cambia respecto al Cucs del Localito.
//  Juegan niños pequeños: la DANA, la humareda y la selección de birras
//  no salen nunca, salvo para el equipo que meta el código Konami.
// =====================================================================
const OCULTAS = new Set(['dana', 'humareda', 'cerveza']);
const quedanTodas = quedan;
quedan = (c, id) => OCULTAS.has(id) && !(c.eq && c.eq.konami) ? 0 : quedanTodas(c, id);

// Código Konami: ↑ ↑ ↓ ↓ ← → ← → B A durante tu turno y a tu equipo le salen esas armas en el menú.
// B es saltar (B del mando, Enter, botón de saltar o la tecla B) y A es disparar (A del mando, espacio, botón de disparar o la tecla A).
TECLAS_ACCION.KeyB = ['konB'];
TECLAS_ACCION.KeyA = [...(TECLAS_ACCION.KeyA || []), 'konA'];
const KONAMI = 'UUDDLRLRBA';
let konamiHecho = '';
function konamiPaso() {
  if (J.pantalla !== 'partida') { konamiHecho = ''; return; }
  const letras = [['arr', 'U'], ['aba', 'D'], ['izq', 'L'], ['der', 'R'], ['salto', 'B'], ['konB', 'B'], ['fuego', 'A'], ['konA', 'A']];
  for (const [accion, l] of letras) {
    if (!Entrada.pulsa(accion)) continue;
    konamiHecho = (konamiHecho + l).slice(-KONAMI.length);
    if (konamiHecho !== KONAMI) continue;
    konamiHecho = '';
    const c = J.actual;
    if (J.fase !== 'turno' || !c || !vivo(c)) return;
    Entrada.limpia();   // que la A no dispare también el arma que tengas
    c.eq.konami = true;
    for (const id of OCULTAS) c.eq.municion[id] = Math.max(c.eq.municion[id] || 0, 1);
    titulo('¡CÓDIGO KONAMI!', DEGRADADO.oro, 4);
    aviso(`LOS ${c.eq.nombre} TIENEN ${[...OCULTAS].map(id => ARMA[id].nombre).join(', ')}`);
    SONIDO.ok();
    return;
  }
}
