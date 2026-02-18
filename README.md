# API Insight - Backend

Backend API server for API Insight, a smart API testing and documentation generation tool powered by Google Gemini AI.

## Overview

This backend provides RESTful APIs for managing API projects, endpoints, running automated scans, analyzing responses, and generating documentation using Google's Gemini AI.

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Validation**: Zod
- **AI Integration**: Google Generative AI (Gemini)
- **HTTP Client**: Axios
- **Rate Limiting**: express-rate-limit

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or remote instance)
- Google Gemini API Key

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```env
NODE_ENV=development
PORT=4000
MONGODB_URI=mongodb://localhost:27017/api-insight
GEMINI_API_KEY=your_gemini_api_key_here
SCAN_RATE_LIMIT_MAX=30
SCAN_RATE_LIMIT_WINDOW_MS=60000
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | Environment mode (development/production) | Yes |
| `PORT` | Server port number | Yes |
| `MONGODB_URI` | MongoDB connection string | Yes |
| `GEMINI_API_KEY` | Google Gemini API key | Yes |
| `SCAN_RATE_LIMIT_MAX` | Maximum scan requests per window | No |
| `SCAN_RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds | No |

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

### Testing
```bash
npm test
npm run test:watch
```

## Project Structure

```
backend/
├── src/
│   └── app/
│       ├── common/
│       │   ├── config/          # Environment configuration
│       │   ├── constants/       # Shared constants
│       │   ├── helpers/         # Utility functions
│       │   ├── middlewares/     # Express middlewares
│       │   ├── clients/         # External API clients
│       │   └── types/           # TypeScript types
│       ├── features/
│       │   ├── project/         # Project management
│       │   ├── endpoint/        # Endpoint management
│       │   ├── scan/            # API scanning engine
│       │   ├── analysis/        # Health analysis
│       │   └── documentation/   # Documentation generation
│       ├── router/              # Route configuration
│       └── server.ts            # Server entry point
├── tsconfig.json
└── package.json
```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Projects
- `POST /api/projects` - Create a new project
- `GET /api/projects` - List all projects (paginated)
- `GET /api/projects/:id` - Get project by ID
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Endpoints
- `POST /api/endpoints` - Create a new endpoint
- `GET /api/endpoints/project/:projectId` - List endpoints for a project
- `GET /api/endpoints/:id` - Get endpoint by ID
- `PATCH /api/endpoints/:id` - Update endpoint
- `DELETE /api/endpoints/:id` - Delete endpoint

### Scans
- `POST /api/scans/run` - Run a scan for selected endpoints
- `GET /api/scans/:id` - Get scan session details
- `GET /api/scans/project/:projectId` - List scan history for a project

### Analysis
- `GET /api/analysis/project/:projectId/health` - Get project health metrics

### Documentation
- `GET /api/documentation/scan/:scanSessionId` - Get generated documentation
- `GET /api/documentation/scan/:scanSessionId/export/markdown` - Export documentation as Markdown

