# ☁️ pregunta-cielo

Página para hacer La Pregunta, con paleta celeste, blanca y rosa pastel.

## Correr localmente

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Personalizar

Todo el texto está en `app/config.ts`: su nombre, tu firma, las razones, la pregunta y lo que dice el botón "No" mientras se escapa.

Los colores están al inicio de `app/globals.css` (variables `--cielo`, `--azul`, `--rosa`…).

## Flujo

1. **Intro**: saludo con su nombre.
2. **Razones**: tarjetas una por una.
3. **Pregunta**: el botón "Sí" crece y el "No" se escapa (en celular también).
4. **Final**: lluvia de corazones y nubes, tu mensaje y la fecha.

## Publicarla

Se puede subir a Vercel tal cual (`vercel` o importando el repo). Si quieres, ponla en un subdominio de tu dominio.
