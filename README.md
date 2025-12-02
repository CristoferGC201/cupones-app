# cupones-app
Cuponera

## 🚀 Guía de Instalación

Sigue estos pasos estrictamente para configurar el entorno de desarrollo y evitar errores de versiones.

### 1. Clonar el repositorio

Descarga el código fuente en tu computadora:

```bash
git clone <https://github.com/CristoferGC201/cupones-app.git>
cd cuponera-app

## Debido a ciertas incompatibilidades entre versiones  usar el siguiente comando. "npm install --legacy-peer-deps"

# Construye la versión web en la carpeta www/
ionic build

# Copia los cambios a la plataforma Android
npx cap add android
npx cap sync
# despues...
ionic serve

## Preparar el entorno nativo (Android)
Para probar todas las funcionalidades (Escáner, Brillo, Persistencia):

Conecta tu celular Android por USB (asegúrate de tener activada la Depuración por USB en las opciones de desarrollador).

Abre el proyecto en Android Studio con: #npx cap open android

