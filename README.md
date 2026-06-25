# Primer TP React Native - Login App

## Cómo correrlo

```bash
npm install
npx expo start
```

Después escaneá el QR con la app **Expo Go** (Android/iOS) o presioná `w` para verlo en el navegador.

## Credenciales hardcodeadas para probar el login

- Usuario: `admin@admin.com`
- Contraseña: `admin123`

Con esas credenciales se muestra el mensaje de éxito. Con cualquier otra
combinación se muestra el mensaje de error "Usuario o contraseña
incorrectos, vuelva a intentar".

## Qué se hizo

- Pantalla principal (`App.js`) con:
  - Header morado con título "Login App (Apellido, Apellido)"
  - Logo dentro de un recuadro (reemplazá la `uri` de la `Image` por tu
    propio logo o por `require('./assets/tu-imagen.png')` si lo tenés local)
  - Dos `TextInput` (email y contraseña, esta última con `secureTextEntry`)
  - Botón "INGRESAR" que valida contra las credenciales hardcodeadas
  - Texto de éxito/error debajo del botón
  - Links de "¿Olvidaste la clave?" y "Crear Cuenta"
