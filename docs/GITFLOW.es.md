# GitFlow — frontend (`feature/frontend-ui`)

Instrucciones en español para alinear el trabajo del dashboard con ramas `main` / `develop`.

## Repositorio nuevo

```bash
git init
git checkout -b main
git add .
git commit -m "Initial commit"
git branch develop
git checkout develop
git checkout -b feature/frontend-ui
```

Trabaja el dashboard en `feature/frontend-ui`. Al terminar, integra en `develop` (pull request o merge local) y, cuando el conjunto backend+frontend esté estable, fusiona `develop` → `main` según la política del equipo.

## Repositorio existente con `main`

```bash
git checkout main
git pull
git checkout develop
git pull
git checkout -b feature/frontend-ui
```

## Rama de solo frontend

Si el monorepo ya tiene backend en `develop`:

```bash
git checkout develop
git pull
git checkout -b feature/frontend-ui
```

Commits sugeridos bajo `frontend/` (React, Tailwind, Framer Motion). No mezclar cambios grandes de backend en la misma rama si el equipo separa revisiones.

## Comandos útiles del dashboard

Desde la carpeta `frontend/`:

```bash
npm install
npm run dev
```

Variable opcional: copia `.env.example` a `.env` y ajusta `VITE_API_BASE` al puerto de Spring Boot.
