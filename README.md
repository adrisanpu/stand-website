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

Trabaja en una rama de tarea, revisa el diff y abre una PR. No incluyas
credenciales, dependencias generadas ni archivos temporales; coordina los
cambios entre repositorios y solicita autorización antes de desplegar.
