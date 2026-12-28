# Zelda Companion App

Aplicación móvil hecha con Ionic y Angular para consultar armas y monstruos de *The Legend of Zelda: Breath of the Wild* y guardar registros propios.

[Página de presentación](https://benjaminstavrakopulos.github.io/zelda.github.io/)

## Funcionalidades

- Registro, inicio de sesión y recuperación de contraseña con Firebase Authentication.
- Listado de armas y monstruos desde la API pública Hyrule Compendium.
- Creación, edición y eliminación de registros con imagen.
- Foto de perfil tomada con la cámara o elegida de la galería.
- Rutas protegidas según el estado de la sesión.
- Página de error 404 con envío de reporte.

## Limitación conocida

La dirección de la API configurada en `src/app/services/compendium-api.service.ts` ya no está disponible, por lo que los listados de armas y monstruos no cargan hasta que se actualice.

## Tecnologías

Ionic 8, Angular 18, TypeScript, Capacitor 6 y Firebase.

## Ejecución local

Requiere Node.js y npm.

```bash
git clone https://github.com/BenjaminStavrakopulos/appZelda.nuevo.git
cd appZelda.nuevo
npm install
npm start
```

La aplicación queda en `http://localhost:4200`. Para usar tu propio proyecto de Firebase, cambia la configuración en `src/environments/`.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/app/pages/auth` | Inicio de sesión, registro y recuperación de contraseña |
| `src/app/pages/main` | Inicio, armas, monstruos, perfil y página 404 |
| `src/app/services` | Conexión con Firebase, API y utilidades |
| `src/app/guards` | Protección de rutas |
| `src/app/shared` | Componentes reutilizables |

Proyecto educativo sin relación con Nintendo.
