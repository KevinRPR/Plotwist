# Plotwist

A React book discovery interface using the Google Books API: search for a title, browse categories and open a book's details without leaving the application.

[Hosted demo](https://lpga2-0.web.app/) · [Source](https://github.com/KevinRPR/Plotwist)

![Plotwist interface](docs/img1.png)

## Main flows

- Search from the navigation bar and open a result's detail page.
- Browse fiction, manga and comics through category pages.
- Read titles, authors, descriptions and available cover images from Google Books.
- Navigate between pages with React Router.

This is a frontend project. Login and signup screens are interface demonstrations; they do not implement an account backend. Book availability and metadata depend on Google Books.

## Stack

React 18, React Router, Axios, CSS, Framer Motion and SweetAlert2. The build uses Create React App (`react-scripts`), not Vite.

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
cp .env.example .env.local
npm start
```

Set `REACT_APP_GOOGLE_BOOKS_API_KEY` in `.env.local` to a Google Books browser key with appropriate API and website restrictions. The value is embedded in the browser build; an environment variable does not make it a server secret. Restart the development server after changing it.

```bash
npm test -- --watchAll=false
npm run build
```

## Code map

| Path | Responsibility |
| --- | --- |
| `src/App.js` | Routes and initial book loading |
| `src/components/navigation.jsx` | Search interaction |
| `src/components/SearchContext.js` | Shared query and results |
| `src/components/BookDetails.jsx` | Book detail loading and presentation |
| `src/components/RandomBooks.jsx` | Category results and pagination |

## Checks and hosting

GitHub Actions runs tests and compilation on pushes and pull requests. Firebase production deployment is manual through the hosting workflow. It requires the repository secret `FIREBASE_SERVICE_ACCOUNT_LPGA2_0` and the Google Books key configured as `REACT_APP_GOOGLE_BOOKS_API_KEY` in repository variables. Pull request previews are limited to branches in this repository.

Firebase serves `build/` and rewrites routes to `index.html` so direct links to book pages work.

## En español

Buscador y explorador de libros con React y Google Books. El proyecto cubre navegación, consulta de una API externa y presentación de resultados. Las pantallas de acceso son demostrativas; no hay autenticación persistente.
