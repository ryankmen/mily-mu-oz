# catalogo-esoterico

Sitio estático + funciones serverless (placeholders) para un catálogo esotérico llamado *Mily*.

## Estructura
```
catalogo-esoterico/
├── index.html
├── style.css
├── script.js
├── README.md
├── /assets
│    └── logo.png
├── /imagenes
│    ├── mily.png
│    ├── Servicio1.png ... Servicio6.png
│    ├── Producto1.png ... Producto9.png
└── /netlify/functions
     ├── createCheckout.js
     └── book.js
```

## Despliegue (GitHub + Netlify)
1. Crear un repo en GitHub y subir la carpeta `catalogo-esoterico`.
2. En Netlify: **Add new site → Import from Git** → seleccionar el repo.
   - Publish directory: `/`
   - Build command: (vacío) — es sitio estático.
3. Configurar *Functions* en Netlify (la carpeta `netlify/functions` será detectada).
4. Antes de usar las funciones serverless reales, configurar variables de entorno en Netlify:
   - `STRIPE_SECRET_KEY`
   - `SUPABASE_URL`, `SUPABASE_KEY` (o Firebase config)
   - `SENDGRID_API_KEY`
   - `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_CALENDAR_ID`
   - `ADMIN_EMAIL`
   - `SITE_URL`

Las funciones incluidas (`createCheckout.js`, `book.js`) son **placeholders** y devuelven respuestas demo. Reemplazar la lógica interna para conectar con Stripe, DB, Google Calendar y SendGrid.

## Uso local
- Puedes servir los archivos con `live-server` o `python -m http.server` en la carpeta.
- Para probar funciones Netlify localmente: instalar `netlify-cli` y correr `netlify dev`.

## Notas
- Todas las imágenes están en `/imagenes` con nombres exactos. No subir carpetas vacías a GitHub: incluir imágenes de placeholder o `.gitkeep`.
- El flujo de pago intenta llamar a `/.netlify/functions/createCheckout`. Si no hay URL de checkout, el frontend abre WhatsApp como fallback.
- El booking hace POST a `/.netlify/functions/book`. Si falla, usa WhatsApp como fallback.
- Zona horaria usada para reservas: `America/Bogota`.
- No incluir claves en el repositorio. Usar variables de entorno en Netlify.

## Alternativa en React
Si prefieres una variante en React, clonar el repo y crear una aplicación con `create-react-app` o Vite. Mantener la misma estructura de datos y endpoints; las funciones serverless se mantienen iguales.

## Licencia
Repositorio de ejemplo — código de muestra para comenzar.
