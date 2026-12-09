# CeiboScribe Transcriptor

Escribe lo que se dice, en vivo, dentro de tu propia computadora. Las páginas de CeiboMed se le conectan por la red de la propia computadora y van recibiendo las frases con el segundo en que se dijo cada una. Lo que escucha **no sale de tu máquina**.

## [Descargar CeiboScribe Transcriptor 0.3.3 — Mac](https://transcriptor.ceibomed.com/)

Si preferís bajarlo desde acá, el archivo está en [la página de la versión 0.3.3](https://github.com/maicol85/ceiboscribe-descargas/releases/tag/v0.3.3), en la sección Assets:

- **Mac:** `CeiboScribe-Transcriptor-0.3.3-mac.zip` — 13.051.054 bytes

## Windows todavía no está disponible

La versión de Windows está escrita, pero **nunca corrió en una computadora con Windows de verdad**: está hecha leyendo la documentación del sistema y nada más. Ni el ícono de la barra, ni el arranque con la sesión, ni la captura del sonido se probaron allá. Se publica cuando se haya probado, no antes.

## Qué necesitás

- Una **Mac**. Probado en Mac con chip Apple; en Mac con chip Intel **no se probó**.
- **No hace falta instalar nada más.** El programa, el motor de transcripción y el detector de voz vienen adentro: no necesitás Python ni Homebrew ni ninguna otra cosa.
- **Internet una sola vez**, para bajar el modelo (1,6 GB). Ver más abajo.

## Cómo se instala

1. Bajá el `.zip` y hacele doble clic. Se abre la carpeta `CeiboScribe-Transcriptor-0.3.3-mac`.
2. Abrí `Instalar.command` con el **Camino A** o el **Camino B** de más abajo. macOS frena el archivo la primera vez, y ahí está cómo destrabarlo.
3. Se abre una ventana negra: es el instalador contando lo que hace. Cuando dice «Listo», ya está.
4. Cerrá la sesión de tu usuario y volvé a entrar (o reiniciá). Ahí el transcriptor arranca solo y queda siempre listo.

Para sacarlo: abrí `Desinstalar.command` de la misma manera (es el mismo tipo de archivo y macOS lo frena igual). Pregunta antes de tocar tus cosas.

## El programa todavía no está firmado

macOS va a decir que **no se abrió** el archivo, que no pudo verificar al desarrollador, o que el programa está «dañado». Las tres cosas quieren decir lo mismo: **nadie pagó el sello de firma**. El cartel no dice que tenga un virus: dice que Apple no revisó quién lo hizo.

### Lo único que NO tenés que hacer: no lo muevas al basurero

En las Mac más nuevas el cartel dice **«No se abrió "Instalar.command"»** y te deja solamente dos botones: **Mover al basurero** y **Listo**. **Apretá «Listo».** Si apretás «Mover al basurero», se borra el instalador y lo tenés que bajar de nuevo.

Tampoco te preocupes si no aparece ningún botón **Abrir**: en esas Mac no aparece. El instalador se abre igual, por cualquiera de los dos caminos de acá abajo. Elegí **uno**: los dos terminan en lo mismo.

### Camino A — por Ajustes del Sistema

1. Doble clic en `Instalar.command`. Va a salir el cartel que dice que no se abrió.
2. Apretá **Listo**. (No «Mover al basurero».)
3. Abrí **Ajustes del Sistema**: el engranaje, en el Dock o en el menú de la manzana.
4. Entrá a **Privacidad y seguridad** y bajá hasta donde dice **Seguridad**. Ahí va a haber un renglón que nombra a `Instalar.command`, con un botón **Abrir igualmente**.
5. Apretá **Abrir igualmente**. Te va a pedir tu contraseña o tu huella.
6. Sale un último aviso, y **ese sí tiene botón «Abrir»**. Apretalo.

Ese renglón de «Seguridad» aparece recién después de haber intentado abrir el archivo, y por un rato. Si no lo ves, volvé a dar doble clic en `Instalar.command`, apretá «Listo» y mirá de nuevo. **Los nombres de los menús pueden variar según tu versión de macOS.**

### Camino B — por la Terminal

Es el camino más corto, y es el que está probado en una Mac nueva. No hay que escribir ningún comando: la dirección del archivo se escribe sola.

1. Abrí la aplicación **Terminal** (Aplicaciones → Utilidades; o buscala con la lupa, escribiendo «Terminal»).
2. **Arrastrá** el archivo `Instalar.command` desde la carpeta hasta adentro de la ventana de Terminal, y soltalo ahí. La dirección se escribe sola.
3. Apretá **Intro**.

### Si tenés una Mac de hace unos años

En las Mac más viejas, hacer **clic derecho** (o control + clic) sobre `Instalar.command` y elegir **Abrir** también destraba el cartel: ahí aparece un botón **Abrir** y con eso alcanza. En las Mac más nuevas ese botón **ya no aparece**, así que no cuentes con eso: si no te sale, usá el Camino A o el Camino B.

### De la marca de internet se ocupa el instalador

macOS le pone una marca a todo lo que llega de internet, y mientras el programa no esté firmado esa marca hace que macOS lo cierre sin mostrar ningún mensaje. **Desde la versión 0.3.3 se la saca el propio instalador** a la copia que acaba de dejar instalada, y después comprueba que el programa arranque de verdad. Si no arranca, te lo dice y **no** te dice que quedó instalado.

#### Si el instalador te dijo que no pudo

Casi nunca pasa, y si no te lo dijo no hace falta que hagas nada de esto. Si te lo dijo, sacala vos una sola vez desde la Terminal (Aplicaciones → Utilidades) y volvé a instalar:

1. Escribí esto, **sin apretar Intro todavía**, dejando un espacio al final:

   ```
   xattr -dr com.apple.quarantine 
   ```

2. Arrastrá la carpeta `CeiboScribe-Transcriptor-0.3.3-mac` adentro de la ventana de Terminal. La dirección se escribe sola.
3. Ahora sí, apretá Intro. No contesta nada: eso es que salió bien.
4. Volvé a abrir `Instalar.command`, con el Camino A o con el Camino B.

El `-r` importa: sin él la marca queda puesta adentro del programa y macOS lo cierra igual.

Hacé esto **solamente** con el archivo bajado de esta página.

## La primera vez: baja el modelo (1,6 GB)

El instalador **no** trae el modelo que entiende lo que se dice, porque pesa 1,6 GB. Lo baja el propio programa, **una sola vez**, la primera vez que lo usás, con una pantalla que dice «Preparando el transcriptor» y te va mostrando el avance. Si la descarga se corta, sigue de donde iba.

- Archivo: `ggml-large-v3-turbo.bin` — 1.624.555.275 bytes (1,51 GiB)
- De dónde: https://huggingface.co/ggerganov/whisper.cpp
- SHA-256: `1fc70f774d38eb169993ac391eea357ef47c88757ef72ee5943879b7e8e2bc69`

Cuando termina, el programa comprueba la huella antes de usarlo; si no coincide, lo borra y avisa. Esa descarga es **la única vez** que el programa se conecta a internet en toda su vida, y solo cuando se la pedís.

## Los permisos que te va a pedir

La primera vez que escuche, macOS pide dos permisos y los tenés que aceptar a mano: **Micrófono** y **Grabación de audio del sistema** (para escuchar el sonido de la propia computadora). Si apretaste «No permitir» por apuro, se arregla en Ajustes del Sistema → Privacidad y seguridad. Los nombres de los menús pueden variar según tu versión de macOS.

## Verificá el archivo

La página de descarga y la página de cada versión muestran la huella (SHA-256) del instalador. Para comprobarla, en la Terminal: `shasum -a 256` seguido del nombre del archivo que bajaste. Tiene que dar exactamente esa huella.

## Cuidados

- El transcriptor escribe lo que se dice. No interpreta nada, no mide nada y no sugiere ningún diagnóstico. **No es un dispositivo médico certificado.**
- **El audio no se guarda en disco** en ningún momento, y lo que escucha no sale de tu computadora.
- Escucha **solo** dentro de tu propia computadora, y cada pedido tiene que traer una clave que el programa genera nueva en cada arranque.
- Sobre música o ruido el motor puede escribir frases que nadie dijo. Hay un detector de voz adentro que lo evita en la mayoría de los casos, pero **revisá siempre lo que salió** antes de usarlo.
- Recomendamos activar FileVault (el cifrado del disco) en la computadora donde corra.
- En una computadora de una institución, consultá antes con informática.

## Lo que viene adentro, y con qué licencia

Usa tecnología Whisper. Vienen adentro del instalador el motor **whisper.cpp** (MIT), el **detector de voz Silero** (MIT) y **Python** (PSF-2.0). El modelo que se baja aparte son los pesos de Whisper de OpenAI (MIT).

Los avisos completos, con el texto de cada licencia, están en [NOTICES](NOTICES), y la misma copia viaja adentro del instalador.
