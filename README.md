# Nevora

### Make work flow.

Nevora is an AI-powered visual workflow automation and agent orchestration platform designed to simplify complex automation through a visual, node-based interface.

It combines workflow orchestration, asynchronous job processing, conditional execution, scheduling, and AI-powered agents in a single platform.

Built with Next.js, NestJS, and Python, Nevora uses a modular architecture that separates frontend interactions, backend orchestration, workflow execution, and AI processing.

---

## Screenshots

### Landing Page
![Nevora Landing Page](docs/screenshots/homepage.png)

### Dashboard
![Nevora Dashboard](docs/screenshots/dashboard.png)

### Workflow Editor
![Nevora Workflow Editor](docs/screenshots/workflow-editor.png)

### AI Node Configuration
![Nevora AI Node Configuration](docs/screenshots/ai-node.png)

### Authentication
![Nevora Sign In](docs/screenshots/sign-in.png)

---

## Features

### Visual Workflow Builder
- Node-based workflow editor powered by React Flow.
- Visual connections between workflow nodes.
- Interactive workflow configuration.
- Dedicated node properties inspector.
- Centralized workflow state management using Zustand.

### Workflow Execution Engine
- Graph-based workflow execution.
- Individual node executors.
- Conditional branching.
- Switch-based multi-branch execution.
- Loop execution and loop completion handling.
- Merge operations.
- Execution context management.
- Skipped-node propagation.
- Error handling and execution timeouts.

### Asynchronous Processing
- Background workflow execution using BullMQ.
- Redis-backed job queues.
- Automatic retry mechanisms.
- Configurable retry attempts and backoff.
- Persistent execution records.
- Scheduled workflow execution.

### AI and Agent Orchestration
- Dedicated Python AI service using FastAPI.
- OpenAI integration through a provider abstraction.
- AI-powered workflow nodes.
- Agent orchestration and tool calling.
- Context and token management.
- Agent memory persistence.
- Retry and concurrency controls.
- Retrieval-Augmented Generation (RAG).

### Knowledge Retrieval
- Document chunking.
- Text embedding generation.
- Vector storage using Qdrant.
- Semantic similarity search.
- Context retrieval for AI responses.

### Backend and Data Management
- Modular NestJS architecture.
- PostgreSQL database integration.
- Prisma ORM.
- JWT-protected endpoints.
- Workflow management.
- Agent session and message persistence.

---

## Architecture

Nevora follows a modular, service-oriented architecture consisting of three primary application layers.

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js, React, TypeScript | Visual interface and workflow management |
| Backend | NestJS, Prisma, PostgreSQL | API, persistence and workflow orchestration |
| AI Service | Python, FastAPI | LLM integration, agents, tools and RAG |

Redis and BullMQ provide asynchronous job processing, allowing workflow execution to happen independently of incoming API requests.

### System Architecture

```text
                  USER
                    |
                    v
          +-------------------+
          |                   |
          |    Next.js        |
          |    Frontend       |
          |                   |
          +-------------------+
                    |
                    v
          +-------------------+
          |                   |
          |    NestJS API     |
          |    Backend        |
          |                   |
          +-------------------+
             |            |
             v            v
       PostgreSQL        Redis
             |            |
             |            v
             |       +----------+
             |       | BullMQ   |
             |       | Workers  |
             |       +----------+
             |            |
             |            v
             |      Workflow Engine
             |            |
             |            v
             |       Node Executors
             |            |
             |            v
             |       AI Service
             |            |
             |            v
             |        FastAPI
             |            |
             |            v
             |       OpenAI API
             |
             v
       Persistent Data
```

### Workflow Execution Flow

When a user executes a workflow:

1. The frontend sends an execution request to the NestJS backend.
2. The backend creates an execution record in PostgreSQL with a pending status.
3. The backend adds an execution job to the BullMQ queue.
4. A background worker retrieves the job.
5. The workflow engine processes the workflow graph using an execution context.
6. Individual node executors perform their respective operations.
7. Conditional nodes determine execution paths, while loop and merge nodes manage more complex control flow.
8. AI nodes communicate with the dedicated Python AI service when AI processing is required.
9. Execution results and statuses are persisted.
10. The frontend can retrieve execution information from the backend.

This separation keeps API request handling independent from potentially long-running workflow operations.

---

## Workflow Node Types

Nevora uses individual node executors to handle different workflow operations.

| Node | Description |
|---|---|
| Trigger | Initiates workflow execution |
| HTTP | Performs HTTP requests |
| Debug | Inspects workflow data |
| IF | Evaluates conditional expressions |
| Switch | Routes execution through multiple branches |
| Loop | Handles repeated execution |
| Loop End | Handles loop completion |
| Merge | Combines workflow execution paths |
| AI | Performs AI-powered operations |

Each executor is responsible for its own operation while sharing the workflow execution context.

---

## AI Service

Nevora includes a dedicated Python AI service built with FastAPI.

Rather than placing LLM operations directly inside the NestJS backend, AI processing is handled through a separate service.

### LLM Integration

- Asynchronous OpenAI API communication.
- Provider abstraction.
- Structured chat messages and tool calls.
- Context and token management.
- Configurable model selection.
- Request timeouts and retry handling.
- Concurrency management.

### Agent Orchestration

The agent service supports:

- Agent execution.
- Tool calling.
- Workflow-related tool operations.
- Context management.
- Agent memory.
- Backend communication through authenticated internal endpoints.

### Retrieval-Augmented Generation

Nevora includes a RAG pipeline for retrieving relevant information before generating AI responses.

The pipeline consists of:

1. Document chunking.
2. Embedding generation.
3. Vector storage in Qdrant.
4. Semantic retrieval.
5. Context construction.

The embedding pipeline uses OpenAI's `text-embedding-3-small` model, with Qdrant providing vector storage and similarity search.

---

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- React Flow
- Zustand
- Tailwind CSS

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Redis
- BullMQ
- JWT Authentication

### AI Service
- Python
- FastAPI
- Pydantic
- OpenAI API
- tiktoken
- Qdrant

### Infrastructure
- Docker
- PostgreSQL
- Redis

---

## Project Structure

```text
Nevora/
│
├── apps/
│   ├── frontend/
│   │   └── Next.js application
│   │
│   ├── backend/
│   │   └── NestJS application
│   │
│   └── ai/
│       └── Python AI service
│
├── docs/
│   └── screenshots/
│       ├── homepage.png
│       ├── sign-in.png
│       ├── dashboard.png
│       ├── workflow-editor.png
│       └── ai-node.png
│
├── docker-compose.yml
├── README.md
└── ...
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Python
- uv
- Docker Desktop

### 1. Clone the Repository

```bash
git clone https://github.com/Tajammul27/Nevora.git

cd Nevora
```

### 2. Start Infrastructure

```bash
docker compose up -d
```

This starts the infrastructure services configured in Docker Compose.

### 3. Configure Environment Variables

Configure the required environment variables for the backend and AI service.

The backend requires database, Redis, authentication, and AI service configuration.

The AI service requires provider configuration, model settings, backend connectivity, and internal API authentication.

Keep API keys and authentication secrets private. Never commit actual credentials to the repository.

### 4. Start the Backend

```bash
cd apps/backend

npm install

npm run start:dev
```

### 5. Start the Frontend

```bash
cd apps/frontend

npm install

npm run dev
```

### 6. Start the AI Service

```bash
cd apps/ai

uv sync

uv run python -m uvicorn ai.main:app --reload --port 8000
```

The AI service exposes a health endpoint:

```text
http://localhost:8000/health
```

### 7. Access Nevora

Open the frontend in your browser:

```text
http://localhost:3000
```

**Note:** Configure the required environment variables and database before starting the applications. Any required database migrations and service dependencies must also be completed.

---

## Engineering Decisions

### Separation of Services

The frontend, backend, and AI service operate independently. This keeps application responsibilities separated and makes individual services easier to maintain.

### Asynchronous Execution

BullMQ and Redis handle background workflow execution, preventing long-running workflows from blocking API request handling.

### Persistent Execution State

PostgreSQL stores workflow and execution data, providing persistence beyond individual worker processes.

### Modular Workflow Engine

Individual node executors handle specific operations while sharing a common execution context. This makes the execution engine extensible without placing every operation inside a single execution component.

### Dedicated AI Infrastructure

Python and FastAPI provide an independent environment for LLM integration, agent orchestration, embeddings, and retrieval.

---

## Future Improvements

- Additional workflow integrations.
- Expanded AI agent capabilities.
- More advanced workflow debugging.
- Improved execution monitoring.
- Additional LLM provider support.
- Expanded scheduling capabilities.

---

## Author

**Tajammul**

Software Engineering | Backend Development | Applied AI

GitHub: [Tajammul27](https://github.com/Tajammul27)

---

*Nevora is an independently developed engineering project exploring visual workflow automation, distributed execution, and applied AI.*