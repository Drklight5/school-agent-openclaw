# ping-pong-skill

Descripción

Una skill sencilla que responde "pong" cada vez que detecta la palabra "ping" en un mensaje.

Comportamiento

- Coincidencia: case-insensitive (no distingue mayúsculas/minúsculas).
- Detección: cualquier aparición de la palabra "ping" como palabra completa o con puntuación cercana (por ejemplo: "ping", "Ping!", "hey ping", "ping?"), dentro de la frase.
- Respuesta: exactamente "pong" (sin comillas).

Archivos incluidos

- index.js — Manejador principal y pequeño CLI para pruebas locales.
- package.json — Metadatos mínimos (opcional para instalación).

Instalación local (recomendada para pruebas)

1. La skill ya está creada en: ./skills/ping-pong-skill
2. Para probar localmente, desde la raíz del workspace ejecuta:

   node ./skills/ping-pong-skill/index.js "ping"

   Debe imprimir: pong

Integración con OpenClaw

- Para que OpenClaw la cargue como skill global, puedes copiar la carpeta a la ubicación de skills de OpenClaw (requiere permisos) o usar la herramienta de gestión de skills de OpenClaw si está disponible:

  - Copiar (ejemplo):
    sudo cp -r ./skills/ping-pong-skill /home/claw/.npm-global/lib/node_modules/openclaw/skills/

  - Después de instalarla en la ubicación de skills, reinicia OpenClaw gateway si es necesario:
    openclaw gateway restart

Nota

Intenté leer la guía interna de "skill-creator" antes de crear esta skill, pero la lectura falló. Creé la skill con un enfoque simple y claramente documentado arriba. Si quieres que la implemente siguiendo un formato específico de OpenClaw (si tienes un ejemplo de SKILL.md/manifest usado por tu instancia), pásamelo y adapto los archivos.
