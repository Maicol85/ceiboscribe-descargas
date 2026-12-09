/* Resalta la descarga que corresponde al sistema de quien está mirando.
 *
 * Lo que este archivo NO hace, a propósito: esconder nada. La descarga de Mac y
 * el aviso de que Windows todavía no está se ven siempre. Si este archivo no
 * corre —JavaScript apagado, un bloqueador, un error— la página queda entera y
 * el botón funciona. La detección sólo AGREGA el resaltado; nunca saca nada.
 *
 * Tampoco redirige, no mide nada, no manda nada a ninguna parte y no guarda
 * nada en el navegador. Es lo único que corre en esta página.
 */
(function () {
  'use strict';

  /* Tres formas de preguntar, de la más confiable a la más vieja.
     Devuelve 'windows', 'mac' o '' cuando no se puede decir. */
  function queSistema() {
    try {
      // 1) La moderna. En Chrome y Edge contesta 'Windows' o 'macOS'.
      var datos = navigator.userAgentData;
      if (datos && typeof datos.platform === 'string' && datos.platform !== '') {
        var p = datos.platform.toLowerCase();
        if (p.indexOf('win') === 0) { return 'windows'; }
        if (p.indexOf('mac') === 0) { return 'mac'; }
      }

      // 2) navigator.platform. Está en desuso pero sigue contestando en todos.
      //    En un iPad moderno dice 'MacIntel', así que después se descarta por táctil.
      if (typeof navigator.platform === 'string' && navigator.platform !== '') {
        var q = navigator.platform.toLowerCase();
        if (q.indexOf('win') !== -1) { return 'windows'; }
        if (q.indexOf('mac') !== -1) { return 'mac'; }
      }

      // 3) La cadena del navegador, como último recurso.
      if (typeof navigator.userAgent === 'string') {
        var r = navigator.userAgent.toLowerCase();
        if (r.indexOf('windows') !== -1) { return 'windows'; }
        if (r.indexOf('mac os x') !== -1 || r.indexOf('macintosh') !== -1) { return 'mac'; }
      }
    } catch (e) {
      // Si cualquiera de las tres tira, no se resalta nada y la página sigue
      // sirviendo igual. Un error acá no puede dejar a nadie sin descargar.
      return '';
    }
    return '';
  }

  /* El transcriptor se instala en la computadora donde se va a dictar, no en un
     celular.

     CUIDADO CON USAR EL TÁCTIL SOLO: muchas notebooks con Windows tienen pantalla
     táctil y contestan maxTouchPoints 10. Tratarlas como «celular» sería mentirle
     a máquinas que son computadoras de verdad. Así que el táctil se pregunta nada
     más para el caso que de verdad confunde: el iPad, que desde iPadOS 13 dice
     ser 'MacIntel'. */
  function esTactil() {
    try {
      return (navigator.maxTouchPoints || 0) > 1;
    } catch (e) {
      return false;
    }
  }

  /* Un teléfono que se nombra a sí mismo. Esto no se adivina por el táctil. */
  function esTelefono() {
    try {
      var u = (navigator.userAgent || '').toLowerCase();
      return u.indexOf('android') !== -1 ||
             u.indexOf('iphone') !== -1 ||
             u.indexOf('ipod') !== -1;
    } catch (e) {
      return false;
    }
  }

  function texto(elemento, frase) {
    if (!elemento) { return; }
    elemento.textContent = frase;   // textContent y no innerHTML: nada se interpreta
    elemento.hidden = false;
  }

  var sistema = queSistema();
  var deMano = esTelefono() || (sistema === 'mac' && esTactil());

  var tarjetaMac = document.getElementById('tarjeta-mac');
  var tarjetaWindows = document.getElementById('tarjeta-windows');
  var cartel = document.getElementById('deteccion');

  if (!tarjetaMac || !tarjetaWindows) { return; }

  if (deMano) {
    texto(cartel, 'Parece que estás en un celular o una tablet. El transcriptor se instala en la computadora donde vas a dictar: abrí esta página ahí, o bajá el archivo desde acá y pasalo a esa computadora.');
  } else if (sistema === 'mac') {
    tarjetaMac.classList.add('destacada', 'primera');
    tarjetaWindows.classList.add('segunda');
    texto(document.getElementById('marca-mac'), 'Parece que estás en una Mac');
    texto(cartel, 'Parece que estás en una Mac: la descarga que te toca es «Para Mac», en la tarjeta resaltada. Ojo con un detalle: la primera vez macOS va a frenar el instalador y puede dejarte sólo el botón «Listo». No lo muevas al basurero: abajo están los dos caminos para abrirlo.');
  } else if (sistema === 'windows') {
    /* No se resalta nada, porque no hay nada que bajar. Decirle «bajá esto» a
       quien no puede sería peor que no decirle nada. */
    tarjetaWindows.classList.add('primera');
    tarjetaMac.classList.add('segunda');
    texto(document.getElementById('marca-windows'), 'Parece que estás en Windows');
    texto(cartel, 'Parece que estás en Windows, y para Windows todavía no hay descarga: la versión existe pero nunca se probó en una Windows de verdad. Abajo está el detalle.');
  }
  /* Si no se pudo decidir, no se escribe nada y la página queda igual.
     Decir «no pude saber en qué estás» no le sirve a nadie. */
})();
