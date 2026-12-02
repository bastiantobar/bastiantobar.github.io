# bastiantobar.github.io

Portafolio profesional de **Bastián Tobar Mori** — Full-Stack Software Engineer — desarrollado en **Angular 19** con **Bootstrap 5.3 + Bootstrap Icons**, componentes standalone, Angular Signals, modo claro/oscuro responsivo y despliegue automatizado a **GitHub Pages**.

## Estructura

- `src/app/data/portfolio.data.ts`: Fuente única de datos (perfil, stack técnico, experiencia laboral, proyectos destacados, educación y enfoque de ingeniería).
- `src/app/components/`: Componentes standalone (`navbar`, `hero`, `tech-stack`, `experience`, `projects`, `education`, `contact-approach`, `footer`).
- `.github/workflows/deploy.yml`: Pipeline de GitHub Actions que compila y publica en GitHub Pages en cada push a `main`.

## Desarrollo local

Requiere Node.js 20+ (probado con Node 22):

```bash
npm install
npm start
```

Compilación de producción:

```bash
npm run build
```

## Despliegue en GitHub Pages

En GitHub → **Settings** → **Pages** → **Build and deployment**, selecciona **Source: GitHub Actions**. Cada push a `main` publicará automáticamente la nueva versión en `https://bastiantobar.github.io/`.
