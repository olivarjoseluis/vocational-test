# Test Vocacional - Orientación Profesional 🚀

Este es un proyecto simple de prueba vocacional desarrollado con **HTML, CSS y JavaScript Vanilla**. La aplicación carga dinámicamente una lista de 100 preguntas desde un archivo JSON y permite al usuario puntuar sus intereses para generar un perfil vocacional.

## 📋 Características

-   **Carga Dinámica**: Las preguntas se obtienen de un archivo externo `questions.json`.
-   **Interfaz Intuitiva**: Diseño limpio y responsivo.
-   **Escala de Interés**: Puntuación del 1 al 5 usando sliders (range inputs).
-   **Generación de Resultados**: Al finalizar, genera un objeto JSON con las respuestas, listo para ser copiado y enviado.

## 🛠️ Estructura del Proyecto

-   `index.html`: Contiene la estructura, estilos (CSS en `<head>`) y lógica (JS al final del `<body>`) de la aplicación.
-   `questions.json`: Archivo de datos que contiene las 100 preguntas categorizadas por área.
-   `README.md`: Este archivo de documentación.

## 🚀 Cómo Ejecutar

Debido a que el proyecto utiliza `fetch` para cargar el archivo `questions.json`, **necesitas ejecutarlo a través de un servidor local** para evitar errores de política CORS (Cross-Origin Resource Sharing) que ocurren al abrir archivos locales directamente en el navegador (`file://`).

### Opción 1: Visual Studio Code (Live Server)
1.  Abre la carpeta del proyecto en VS Code.
2.  Instala la extensión **Live Server**.
3.  Haz clic derecho en `index.html` y selecciona **"Open with Live Server"**.

### Opción 2: Python (Terminal)
Si tienes Python instalado, puedes levantar un servidor HTTP simple desde la terminal:

1.  Navega a la carpeta del proyecto:
    ```bash
    cd /ruta/a/tu/proyecto
    ```
2.  Ejecuta el servidor:
    ```bash
    # Python 3
    python3 -m http.server
    ```
3.  Abre tu navegador en `http://localhost:8000`.

## 📤 Formato de Salida

Al finalizar el test, se generará un JSON con el siguiente formato:

```json
{
  "usuario": "Primo",
  "fecha": "2026-02-05T...",
  "version": "2026.1",
  "respuestas": [
    {
      "id": 1,
      "area": "Tecnología/Mecánica",
      "puntaje": 5
    },
    ...
  ]
}
```
