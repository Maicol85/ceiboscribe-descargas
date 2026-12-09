# De dónde salió cada licencia de NOTICES

Hasta el 2026-12-09 faltaban dos textos y estaban marcados como pendientes.
**Ya no falta ninguno.** Los dos se leyeron de los paquetes exactos que se
empaquetaron, **en esta computadora y sin bajar nada de internet**.

---

## 1. PyObjC — RESUELTO

**Dónde estaba:** adentro del propio paquete instalado, en la ficha de
**pyobjc-framework-Cocoa 12.2.2**, en su archivo `LICENSE.txt`. La búsqueda
anterior había mirado la ficha de **pyobjc-core**, que no trae el archivo, y el
repositorio en internet, que contestó «no existe». Estaba a un paquete de
distancia.

**Qué apareció, que era justo lo que faltaba:** a nombre de quién está el
copyright.

> Copyright 2002, 2003 - Bill Bumgarner, Ronald Oussoren, Steve Majewski,
> Lele Gaifax, et.al.
> Copyright 2003-2025 - Ronald Oussoren

Es MIT, como se sabía. El texto entero quedó copiado en la sección 6 de
`NOTICES`, palabra por palabra.

Huella del archivo de donde se copió:
`0ca04b07928d4872b9d9bb22187ca0426dd8bfab08f26eada0999a71dc81aaff`

**Un cabo que se ató de paso:** ese aviso dice que «libffi-src» es un producto
aparte con su propia licencia. Se revisó qué pasa con libffi en lo que
repartimos: no hay ningún archivo suyo adentro, y el binario de PyObjC no la
trae compilada sino que usa la que viene con macOS. No hay licencia de libffi
que agregar. La cuenta quedó anotada en `NOTICES`.

---

## 2. PyInstaller — RESUELTO

**Dónde estaba:** en el `COPYING.txt` que trae el propio PyInstaller **6.22.3**
instalado en el entorno de armado de este proyecto — la versión exacta con la
que se arma el programa, no la rama de desarrollo.

Quedaron copiados en la sección 7 de `NOTICES`, palabra por palabra y
comparados contra el original:

- el aviso de copyright (PyInstaller Development Team, Giovanni Bajo, McMillan
  Enterprises);
- la **«Bootloader Exception»** completa, que es la que permite repartir
  CeiboScribe empaquetado sin publicar su código;
- la lista de qué cuenta como «bootloader y archivos relacionados».

**Un cabo que se ató de paso:** el mismo archivo avisa que PyInstaller puede
meter adentro del ejecutable otros archivos suyos con licencia Apache 2.0 (los
«run-time hooks» y la pantalla de bienvenida). Se miró el programa armado y no
hay ninguno: lo único de PyInstaller que viaja es el bootloader, que es lo que
la excepción cubre. Si algún día se usara alguno, hay que agregar la Apache 2.0.

---

## Lo que ya estaba bien y sigue igual

Whisper de OpenAI (MIT), whisper.cpp (MIT), el modelo large-v3-turbo (MIT, con
tamaño y huella), Python (PSF-2.0, texto entero) y Silero VAD (MIT, con tamaño y
huella). Y queda anotado a propósito que **no se usa ffmpeg** en ninguna parte,
para que nadie tenga que volver a investigarlo.

**No queda nada pendiente de licencias para publicar el instalador de Mac.**
