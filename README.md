# Ferretería Zelaya — página web estática

Página de presentación digital para **Ferretería Zelaya**, construida únicamente con **HTML5, CSS3, JavaScript y Bootstrap 5**.

- ❌ Sin base de datos
- ❌ Sin PHP
- ❌ Sin backend
- ❌ Sin autenticación
- ✅ Funciona en Vercel, GitHub Pages, Netlify o cualquier hosting estático
- ✅ Prioridad: contacto por WhatsApp en un clic
- ✅ Sin generador de QR en la página (el código QR definitivo ya existe y apunta a esta URL)

Sitio publicado: **https://ferreteria-zelaya.vercel.app/**

---

## 1. Ejecutar en local

### Opción A — abrir directamente
Abre `index.html` con doble clic.

### Opción B — servidor local (recomendado)
Desde la carpeta del proyecto:

```powershell
python -m http.server 8080
```

Luego visita:

```
http://localhost:8080
```

Si tienes Node.js:

```bash
npx serve .
```

> Las 16 fotos de productos están incluidas en `img/productos/` (funcionan sin internet). Las imágenes del banner y de la sección “Nosotros” se cargan desde Unsplash. Las librerías están incluidas en `css/` y `js/vendor/`.

---

## 2. Estructura

```
ferreteria-zelaya/
├── index.html
├── css/
│   ├── bootstrap.min.css
│   ├── bootstrap-icons.min.css
│   ├── fonts/            # fuentes de Bootstrap Icons (locales)
│   └── styles.css        # diseño personalizado
├── js/
│   ├── config.js         # datos del negocio (número, dirección, horario)
│   ├── whatsapp.js       # enlaces wa.me con mensajes codificados
│   ├── productos.js      # catálogo editable
│   ├── main.js           # renderizado, filtros y tarjetas
│   └── vendor/           # Bootstrap (local, sin CDN)
├── img/
│   ├── logo.png          # logotipo provisional
│   ├── productos/        # fotos reales de cada producto + CREDITOS.md
│   └── banners/
├── generar_logo.ps1      # regenera logo.png
└── README.md
```

---

## 3. Configurar los datos del negocio

Edita `js/config.js`:

```js
whatsapp: '50370455139',        // solo dígitos, con código de país 503
telefonoVisible: '+503 7045 5139',
direccion: 'Polígono 18, San Sebastián Salitrillo, Santa Ana, El Salvador',
horario: 'Domingo a viernes, 7:00 a.m. a 5:00 p.m.',
```

El enlace de WhatsApp se construye así:

```
https://wa.me/50370455139?text=MENSAJE_CODIFICADO
```

Todos los mensajes usan `encodeURIComponent()`. El número se limpia con `replace(/\D/g, '')`, por lo que aceptar `+503 7045 5139` o `503-7045-5139` sin problema.

### Mensajes disponibles
- Bienvenida: botones de hero, menú, contacto, botón flotante y footer.
- Cotización: botón “Solicitar cotización” del catálogo y la banda roja.
- Producto: botón de cada tarjeta, con el nombre del producto incluido.

---

## 4. Editar productos

Edita el arreglo `PRODUCTOS` en `js/productos.js`:

```js
{
  nombre: 'Taladro percutor inalámbrico',
  categoria: 'Herramientas',
  descripcion: 'Texto del producto.',
  imagen: 'img/productos/taladro-percutor.jpg',
  marca: 'Total',       // opcional
  precio: '$45.00'      // opcional
}
```

Categorías disponibles: `Herramientas`, `Construcción`, `Electricidad`, `Fontanería`, `Pinturas`, `Tornillería`, `Accesorios`.

Los precios son **referenciales**; la disponibilidad y el precio final se confirman por WhatsApp.

Cada producto usa una foto real guardada en `img/productos/` que muestra exactamente el artículo indicado (por ejemplo, el martillo muestra un martillo). Si reemplazas una imagen, coloca el archivo en esa carpeta, actualiza la ruta en `productos.js` y su línea en `img/productos/CREDITOS.md` (las fotos actuales provienen de Wikimedia Commons con licencias CC/dominio público).

---

## 5. Publicar

### Vercel (forma actual)
El repositorio `William-Zelaya/FerreteriaZelayaweb` está conectado a Vercel. Cada `git push` a `main` despliega automáticamente:

```powershell
git add .
git commit -m "Cambios en la página"
git push origin main
```

- Build command: vacío.
- Publish directory: raíz del proyecto (`.`).
- URL de producción: https://ferreteria-zelaya.vercel.app/

### GitHub Pages
1. Sube todos los archivos al repositorio.
2. En GitHub: **Settings → Pages → Source → Deploy from a branch → main / root → Save**.
3. La URL será `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

### Netlify
1. **Add new site → Import an existing project** y conecta el repo.
2. Build command: vacío. Publish directory: `.`.
3. Publica y usa la URL que te asigne.

---

## 6. Reemplazar el logotipo provisional

El logo actual es provisional, creado con los colores rojo, negro y blanco.

1. Reemplaza `img/logo.png` por el logo real (PNG con fondo transparente, idealmente 512×512).
2. Si quieres regenerar el logo provisional, ejecuta:

```powershell
powershell -ExecutionPolicy Bypass -File generar_logo.ps1
```

> El script sobrescribe `img/logo.png`; guarda una copia antes si ya pusiste tu propio logo.

---

## 7. Verificación recomendada después de un cambio

- Probar los 5 botones de WhatsApp desde el celular.
- Probar un filtro de categoría y la consulta de un producto.
- Confirmar que las 16 fotos cargan correctamente.
- Confirmar que el QR impreso existente abre https://ferreteria-zelaya.vercel.app/.
