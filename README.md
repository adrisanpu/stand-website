# Stand · Web comercial

Web pública de presentación de Stand, creada con React y Vite. Es un repositorio
independiente de la [aplicación de juegos](https://github.com/adrisanpu/stand-frontend)
y del [backend](https://github.com/adrisanpu/stand-backend).

## Puesta en marcha

Con **Node.js 20** y npm, desde la raíz de este repositorio:

```bash
npm ci
npm run dev
```

Vite muestra la URL local. `npm run build` genera `dist/` y `npm run preview`
permite previsualizar ese build. El CI ejecuta instalación y build en las PR
hacia `dev` y `main`; el build local no publica la web.

## Dónde trabajar

| Ruta | Contenido |
|---|---|
| `src/App.jsx` y `src/components/` | Estructura y secciones |
| `src/locales/` y `src/i18n/` | Textos e idiomas |
| `src/data/`, `src/constants/` y `public/` | Datos y recursos |
| `src/index.css` y `tailwind.config.js` | Estilos |

Mantén coherentes los textos en español e inglés y optimiza los recursos para
web. Utiliza únicamente imágenes y otros activos con autorización de uso.

La web utiliza fondos claros cálidos, tarjetas blancas y el naranja de Stand
para botones y detalles. Los tokens están en `tailwind.config.js`: usa
`brand.accent` (naranja oscuro) para texto con contraste sobre fondos claros
y `text-brand-dark` sobre botones naranjas. Cabecera y pie utilizan el
logotipo tipográfico compartido `src/components/Wordmark.jsx`: «stand» en
Space Grotesk 700, como el titular del hero, con el punto naranja.
Se renderiza como texto nítido en cabecera y pie, sin imágenes raster.
Los PNG exportados están en `public/images/`: `stand-logo-dark.png`
(letras oscuras), `stand-logo-light.png` (letras blancas) y
`stand-logo-dot.png` (punto naranja). Todos tienen fondo transparente;
los logotipos completos miden 2910 × 796 y el punto 260 × 260.
El favicon utiliza el punto. Las rutas raster antiguas también sirven
la nueva identidad para mantener compatibilidad; el SVG trazado es un
recurso histórico que no se utiliza en la interfaz.
El hero conserva el mosaico con un degradado claro; las
capturas mantienen los colores originales de cada juego.

El orden de contenido es Hero → Plug & play → Catálogo → Datos y
fidelización → Contacto. La sección de piloto no se monta temporalmente;
se conservan `ClientLogos.jsx`, sus textos y recursos para recuperarla.
`HowItWorks.jsx` conserva el ancla
`#how-it-works`, pero solo muestra las opciones Plug & play, sin la
introducción ni los tres pasos. `DataValue.jsx` presenta registro, CRM de
contactos, cuestionarios, analítica y premios, con límites de plan e
integración explícitos; no promete automatización comercial ni preguntas
abiertas que el editor no permite.

### Capturas del hero

El mosaico de `src/components/Hero.jsx` utiliza capturas reales de RULETA,
DRIVE, BASKET, T1MER, EMPAREJA2 y STACK en `public/images/games/`.
Proceden de las demos locales actuales de `stand-frontend`, sin modificar
su funcionamiento; no son ilustraciones ni logotipos usados como capturas.

Para renovarlas, ejecuta la aplicación de juegos desde su propio directorio,
abre `/preview/<TIPO>?lang=es&embedded=1` con un viewport de 480 × 800
y captura el elemento `.participant-preview` cuando termine de cargar.
Inicia la partida en DRIVE, T1MER, STACK y BASKET; captura T1MER antes de que se
oculte el cronómetro y STACK antes del resultado. En LETRAS, añade el
código simulado propio `1000`. No uses datos de participantes reales.
Para STACK, configura la captura con `skin: 'pizza'`. Para EMPAREJA2,
usa `numPairs: 1` y `catalogPairs` con Mario y Luigi, la pareja de
`pairGroupId: "1"` de `stand-backend/scripts/empareja2_catalog_items.json`.
El catálogo local solo aporta nombres. Para las ilustraciones de EMPAREJA2,
usa los recursos existentes `Mario Bros.png` y `Luigi.png` del bucket de
personajes configurado como `CHAR_BUCKET` y pásalos mediante `imageUrl` a
las tarjetas de la sesión de captura. No publiques credenciales ni enlaces
firmados en el código. Aplica estas opciones únicamente a la sesión de
captura, sin alterar la configuración de las demos publicadas.
Conserva los PNG originales como recursos de trabajo y genera WebP de
480 × 740, manteniendo las proporciones con bandas oscuras (`#141419`)
cuando sea necesario. Los originales de esta renovación se conservan
en el espacio de sesión; la web solo sirve los WebP optimizados.
El mosaico es decorativo y estático; sus imágenes no abren demos.

El catálogo reutiliza estas capturas y la de LETRAS para mostrar
las vistas de juego completas, sin recortarlas, en una única fila con scroll
lateral, botones de navegación y acceso por teclado y gestos nativos.
CUPIDO y SEMAFORO conservan
sus logotipos. DRIVE abre su demo mediante `/preview/DRIVE`; IMPOSTOR se
presenta con su logotipo y sin botón de prueba mientras no tenga demo pública.
LETRAS tampoco ofrece demo hasta que `/preview/LETRAS` esté desplegada en la
aplicación de producción. Mantén `previewType: null` en ambas fichas hasta que
sus rutas públicas sean funcionales.

Trabaja en una rama de tarea, revisa el diff y abre una PR. No incluyas
credenciales, dependencias generadas ni archivos temporales; coordina los
cambios entre repositorios y solicita autorización antes de desplegar.
