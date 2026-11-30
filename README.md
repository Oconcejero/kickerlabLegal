# KickerLab · Web Legal y de Soporte (GitHub Pages)

Sitio estático con la documentación oficial exigida por **Apple App Store Connect** y **Google Play Console**.

## Archivos incluidos
- `index.html` → Página de Soporte e índice legal (**Support URL** en App Store)
- `privacy.html` → Política de Privacidad RGPD (**Privacy Policy URL** en Google Play y App Store)
- `terms.html` → Términos y Condiciones de Uso
- `eula.html` → Acuerdo de Licencia de Usuario Final (EULA)
- `delete-account.html` → Guía de eliminación de cuenta y datos (**Delete Account URL** en Google Play)
- `styles.css` → Estilos oscuros responsivos de KickerLab (sin dependencias externas)
- `.nojekyll` → Sirve los archivos estáticos directamente en GitHub Pages

## Cómo publicarlo en GitHub Pages (2 minutos)
1. Crea un repositorio **público** en GitHub (por ejemplo `kickerLabLegacy` o `kickerlab-legal`).
2. Sube el contenido de esta carpeta a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "Publicar web legal y soporte de KickerLab"
   git branch -M main
   git remote add origin https://github.com/<TU_USUARIO>/<TU_REPO>.git
   git push -u origin main
   ```
3. En GitHub entra en **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` y carpeta `/ (root)` → **Save**
4. En ~1 minuto tendrás listas tus URLs HTTPS para las tiendas:
   - **Soporte (App Store)**: `https://<TU_USUARIO>.github.io/<TU_REPO>/`
   - **Privacidad (Google Play + App Store)**: `https://<TU_USUARIO>.github.io/<TU_REPO>/privacy.html`
   - **Términos**: `https://<TU_USUARIO>.github.io/<TU_REPO>/terms.html`
   - **EULA**: `https://<TU_USUARIO>.github.io/<TU_REPO>/eula.html`
   - **Eliminar cuenta (Google Play)**: `https://<TU_USUARIO>.github.io/<TU_REPO>/delete-account.html`
