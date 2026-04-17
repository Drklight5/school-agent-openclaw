# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.


## Canvas LMS (canvas-lms skill)

Local skill path: ./skills/canvas-lms

Environment variables (recommended):

- CANVAS_TOKEN — API token generated in Canvas (Account → Settings → New Access Token)
- CANVAS_URL — Base URL for your Canvas instance, e.g. https://canvas.instructure.com or https://canvas.yourschool.edu

Notes:

- Create a `.env` file in the skill folder or set the variables in your shell before running the CLI.
- The skill ships with a small Node.js CLI (cli.js) and `api.js` helper. To install dependencies (once) run:

  cd ./skills/canvas-lms && npm install

- Example usage (from workspace root):

  node ./skills/canvas-lms/cli.js list-courses
  node ./skills/canvas-lms/cli.js list-assignments <course_id>
  node ./skills/canvas-lms/cli.js list-announcements <course_id>

- Do NOT commit your .env or token to git. Use the included `.env.example` for reference.

## ping-pong-skill

Local skill path: ./skills/ping-pong-skill

Notes:

- Simple Node.js module `index.js` with `match(text)` and `handle(text)` helpers. CLI test: `node ./skills/ping-pong-skill/index.js "ping"`.
- Useful for quick local tests and demonstration of skill triggers.
