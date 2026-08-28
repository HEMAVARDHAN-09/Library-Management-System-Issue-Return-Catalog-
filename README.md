# Library Management System API

A lightweight REST API built with Node.js and Express for serving a product catalog and a basic user profile. This project is a simple backend starter that can be extended with persistence, authentication, and library-specific issue and return workflows.

## Features

- Welcome endpoint for confirming that the server is running
- Product catalog endpoint returning JSON data
- Profile endpoint returning user information
- Minimal Express setup with no database configuration required

## Tech Stack

- Node.js
- Express 5
- CommonJS modules

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

1. Clone the repository:

	```bash
	git clone https://github.com/HEMAVARDHAN-09/Library-Management-System-Issue-Return-Catalog-.git
	cd Library-Management-System-Issue-Return-Catalog-
	```

2. Install dependencies:

	```bash
	npm install
	```

3. Start the server:

	```bash
	npm start
	```

The API runs at `http://localhost:3000` by default. Set the `PORT` environment variable to use another port.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Returns a server welcome message |
| `GET` | `/health` | Returns the service health status |
| `GET` | `/products` | Returns the available product catalog as JSON |
| `GET` | `/profile` | Returns the configured profile as JSON |

### Example Requests

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl http://localhost:3000/products
curl http://localhost:3000/profile
```

### Example Profile Response

```json
{
  "name": "Hemavardhan",
  "batch": "CSE-AIML"
}
```

## Project Structure

```text
.
├── server.js       # Express application and route definitions
├── data/
│   └── products.js  # Product catalog data
├── package.json     # Project metadata, scripts, and dependencies
├── package-lock.json
└── README.md
```

The catalog is stored in `data/products.js` so it is included in source control and available after a fresh clone.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the API on port 3000 |
| `npm test` | Placeholder test script |

## Future Improvements

- Add library issue and return operations
- Add request validation and consistent error responses
- Add automated tests
- Add persistent storage and authentication

## License

This project is licensed under the ISC License.
