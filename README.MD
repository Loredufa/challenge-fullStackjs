# Full Stack JS Challenge

Aplicación web full-stack que obtiene, parsea y muestra datos de archivos CSV desde una API externa.

- **API**: Node.js + Express — obtiene los archivos de la API externa, valida el contenido CSV y expone un endpoint REST.
- **Frontend**: React + Redux + React Bootstrap — consume la API y muestra los datos en una tabla con filtro.

## Quick Start

> Requiere Docker y Docker Compose instalados.

```bash
./start.sh
```

Luego abrí **http://localhost:8080** en el navegador.

---

## Requisitos previos

- Node.js 14+ (API) / Node.js 16+ (Frontend)
- npm
- Docker + Docker Compose (para correr en contenedores)

## Correr localmente

### 1. API

```bash
cd api
npm install
npm start
```

Corre en `http://localhost:3000`.

### 2. Frontend

En una terminal separada:

```bash
cd frontend
npm install
npm start
```

Corre en `http://localhost:8080`. Las peticiones a `/files/*` se proxean automáticamente a la API en `localhost:3000`.

## Correr con Docker Compose

```bash
docker-compose up --build
```

- API: `http://localhost:3000`
- Frontend: `http://localhost:8080`

El contenedor nginx del frontend proxea las peticiones a `/files/*` hacia el contenedor de la API.

## Correr los tests

### API (Mocha + Chai)

```bash
cd api
npm test
```

### Frontend (Jest)

```bash
cd frontend
npm test
```

### Lint (StandardJS)

```bash
cd api
npm run lint
```

## Endpoints de la API

### `GET /files/data`

Obtiene todos los archivos de la API externa, parsea y valida su contenido CSV, y devuelve los datos.

Query param opcional: `?fileName=<nombre>` para filtrar por un archivo específico.

**Respuesta:**
```json
[
  {
    "file": "test1.csv",
    "lines": [
      { "text": "RgTya", "number": 64075909, "hex": "70ad29aacf0b690b0467fe2b2767f765" }
    ]
  }
]
```

### `GET /files/list`

Devuelve la lista de nombres de archivos disponibles en la API externa.

**Respuesta:**
```json
{ "files": ["test1.csv", "test2.csv", "test3.csv"] }
```

### `GET /health`

Endpoint de health check.

**Respuesta:** `{ "status": "ok" }`

## Arquitectura

![Diagrama de arquitectura y flujo de datos](<Diagrama de arquitectura y flujo de datos.png>)

### Flujo de datos

1. El browser pide `GET /files/data` al nginx del frontend
2. Nginx proxea la request al contenedor de la API en `:3000`
3. La API consulta la lista de archivos a la API externa
4. Por cada archivo descarga el CSV y valida cada línea (4 campos, number válido, hex de 32 dígitos)
5. Devuelve solo las líneas válidas como JSON
6. Redux almacena el resultado y React renderiza la tabla

## Estructura del proyecto

```
challenge-fullStackjs/
├── docker-compose.yml
├── api/
│   ├── src/
│   │   ├── adapters/external.api.js   # Cliente de la API externa
│   │   ├── routes/files.routes.js     # Rutas de Express
│   │   ├── services/file.services.js  # Parseo CSV + lógica de datos
│   │   ├── app.js
│   │   └── index.js
│   └── test/file.test.js
└── frontend/
    ├── src/
    │   ├── store/
    │   │   ├── index.js               # Redux store
    │   │   └── slices/filesSlice.js   # Redux slice + async thunks
    │   ├── components/FilesTable.js   # Componente principal de la tabla
    │   ├── services/api.js            # Wrappers de fetch
    │   ├── App.js
    │   └── index.js
    └── test/FilesSlices.test.js
```
