
# 🧠 RAG Knowledge Assistant

A full-stack Retrieval-Augmented Generation (RAG) application built from scratch using JavaScript, featuring semantic search, vector embeddings, context-grounded AI responses, and Model Context Protocol (MCP) integration.

![Version](https://img.shields.io/badge/Version-1.0-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![pgvector](https://img.shields.io/badge/Vector_DB-pgvector-blue)
![Gemini](https://img.shields.io/badge/LLM-Gemini-4285F4)
![MCP](https://img.shields.io/badge/Protocol-MCP-purple)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)

---

## 🌐 Live Demo

| Resource | Link |
|---|---|
| RAG Knowledge Assistant | [Launch Application](https://rag-knowledge-assistant-86q6.vercel.app/) |
| Interactive Architecture Guide | [How RAG Works](https://rag-knowledge-assistant-86q6.vercel.app/architecture) |
| Backend Health Check | [API Health](https://rag-knowledge-assistant-ecru.vercel.app/api/health) |
| MCP Server | `https://rag-knowledge-assistant-ecru.vercel.app/mcp` |

---

## 📖 About the Project

This project was built to understand the internal workings of Retrieval-Augmented Generation rather than relying on high-level frameworks such as LangChain or LlamaIndex.

The entire RAG pipeline — from document ingestion and chunking to embedding generation, vector storage, semantic retrieval, prompt augmentation, and LLM-based answer generation — is implemented using JavaScript.

The application also exposes its knowledge base through MCP, allowing external AI applications such as ChatGPT to retrieve information from the same vector database.

### Key Objectives

- Understand RAG from first principles.
- Build an end-to-end AI system using JavaScript.
- Explore embeddings, vector databases, and semantic search.
- Generate answers grounded in retrieved documents.
- Expose a reusable knowledge base through MCP.
- Make RAG concepts accessible through interactive visualizations.

---

## ✨ Features

### Document Ingestion

- PDF upload and text extraction
- Webpage ingestion through URLs
- Plain-text document ingestion
- Text cleaning and Unicode normalization
- Automatic overlapping text chunking

### Semantic Search

- Local embedding inference using Transformers.js
- 384-dimensional vector embeddings
- PostgreSQL with pgvector
- Cosine similarity-based retrieval
- Top-K document chunk selection

### AI-Powered Question Answering

- Context-grounded answer generation using Google Gemini
- Prompt augmentation with retrieved document chunks
- Source attribution and similarity scores
- Strict RAG prompting without general-knowledge fallback

### MCP Integration

- Remote MCP server using Streamable HTTP
- Read-only knowledge base search tool
- Shared retrieval engine across multiple AI interfaces
- Successfully integrated and tested with ChatGPT

### Interactive Learning Guide

- Complete system architecture visualization
- Interactive chunking and overlap playground
- Embedding visualization
- Interactive cosine similarity demonstration
- Top-K retrieval playground

### User Interface

- Responsive React application
- Material UI components
- Dark and light themes
- Document upload sidebar
- Chat interface with expandable source references

---

## 🏗️ System Architecture

The application consists of two main pipelines: document ingestion and question answering.

Both pipelines share the same embedding model and vector database.

```mermaid
flowchart TD
    USER["User"] --> UI["React Frontend"]
    UI --> API["Node.js / Express API"]

    HOST["ChatGPT / MCP-compatible AI Host"]
    HOST <-->|MCP| MCP["MCP Server"]

    API --> ING["Document Ingestion"]
    API --> RAG["RAG Service"]

    ING --> CHUNK["Text Extraction and Chunking"]
    CHUNK --> EMB["Transformers.js Embedding Model"]
    EMB --> DB[("PostgreSQL + pgvector")]

    RAG --> RET["Shared Retrieval Engine"]
    MCP --> RET
    RET --> QEMB["Question Embedding"]
    QEMB --> SEARCH["Cosine Similarity Search"]
    SEARCH <--> DB
    SEARCH --> CTX["Retrieved Document Chunks"]

    CTX --> PROMPT["Prompt Augmentation"]
    PROMPT --> LLM["Google Gemini"]
    LLM --> ANSWER["Answer + Sources"]
    ANSWER --> UI

    CTX --> MCP
```

---

## 📥 1. Document Ingestion Pipeline

Document ingestion converts unstructured information into searchable vector representations.

```mermaid
flowchart TD
    PDF["PDF Document"] --> EXTRACT["Text Extraction"]
    URL["Webpage URL"] --> EXTRACT
    TEXT["Plain Text"] --> CLEAN["Text Normalization"]

    EXTRACT --> CLEAN
    CLEAN --> CHUNK["Chunking: 120 Words"]
    CHUNK --> OVERLAP["20-Word Overlap"]
    OVERLAP --> EMB["Transformers.js"]
    EMB --> VECTOR["384-Dimensional Embeddings"]
    VECTOR --> STORE[("PostgreSQL + pgvector")]
```

### Ingestion Configuration

| Parameter | Value |
|---|---|
| Chunking strategy | Word-based |
| Chunk size | 120 words |
| Chunk overlap | 20 words |
| Chunk stride | 100 words |
| Embedding model | Xenova/all-MiniLM-L6-v2 |
| Embedding dimensions | 384 |
| Pooling strategy | Mean pooling |
| Vector normalization | Enabled |
| PDF upload limit | 4 MB |

Document embeddings are generated during ingestion and stored for reuse during question answering.

---

## 🔍 2. Retrieval Pipeline

When a user submits a question, the backend generates an embedding using the same model used during document ingestion.

The question embedding is compared with stored document embeddings using cosine similarity.

```mermaid
flowchart TD
    Q["User Question"] --> EMB["Generate Question Embedding"]
    EMB --> SEARCH["Cosine Similarity Search"]
    DB[("Stored Document Embeddings")] --> SEARCH
    SEARCH --> RANK["Rank Chunks by Similarity"]
    RANK --> TOPK["Select Top 3 Chunks"]
    TOPK --> CONTEXT["Retrieved Text and Source Metadata"]
```

### Cosine Similarity

Cosine similarity measures the directional similarity between two non-zero vectors.

```math
\text{similarity}(A,B) =
\frac{A \cdot B}{\|A\| \|B\|}
```

| Similarity | Interpretation |
|---|---|
| 1 | Same vector direction |
| 0 | Orthogonal vectors |
| -1 | Opposite vector directions |

Similarity scores indicate vector similarity, not answer correctness or confidence.

### pgvector Query

```sql
SELECT
    dc.id,
    dc.content,
    dc.chunk_index,
    d.title AS document_title,
    1 - (dc.embedding <=> $1::vector) AS similarity
FROM document_chunks dc
JOIN documents d
    ON d.id = dc.document_id
ORDER BY dc.embedding <=> $1::vector ASC
LIMIT $2;
```

The `<=>` operator calculates cosine distance.

Cosine similarity is calculated as:

```text
Cosine Similarity = 1 - Cosine Distance
```

The standard RAG pipeline retrieves up to three chunks.

---

## 🤖 3. Prompt Augmentation and Answer Generation

The retrieved text is combined with the original question and grounding instructions before being sent to Google Gemini.

```mermaid
flowchart TD
    Q["Original Question"] --> P["Augmented Prompt"]
    C["Retrieved Document Chunks"] --> P
    I["Grounding Instructions"] --> P
    P --> LLM["Google Gemini"]
    LLM --> A["Generated Answer"]
    A --> S["Answer with Source References"]
```

### Example

**User question**

```text
What is React?
```

**Retrieved context**

```text
React is a JavaScript library for building user interfaces
from reusable components.
```

**Generated answer**

```text
React is a JavaScript library used for building user
interfaces from reusable components. [Source 1]
```

The generated response does not need to be a word-for-word copy of the original document. It can summarize or paraphrase retrieved information while remaining grounded in the supplied context.

### Strict RAG Mode

The LLM is instructed to:

- Answer using only retrieved context.
- Avoid introducing unsupported information.
- Cite relevant document sources.
- Acknowledge insufficient information when necessary.

Version 1 does not implement a separate general-knowledge fallback.

Prompt-based grounding reduces unsupported responses but does not guarantee that hallucinations are eliminated.

---

## 🔌 4. Model Context Protocol (MCP)

The knowledge base is not limited to the React application.

A remote MCP server exposes the same retrieval engine to MCP-compatible AI applications.

```mermaid
flowchart TD
    REACT["React Application"] <-->|REST API| RAG["RAG Service"]
    HOST["ChatGPT / External AI Host"] <-->|MCP| MCP["MCP Server"]

    RAG --> RET["Shared Retrieval Engine"]
    MCP <--> RET

    RET <--> DB[("PostgreSQL + pgvector")]

    RET --> RAG
    RAG <-->|Prompt / Answer| GEMINI["Google Gemini"]
```

### MCP Server Details

| Property | Value |
|---|---|
| Server name | rag-knowledge-assistant |
| Version | 1.0.0 |
| Transport | Streamable HTTP |
| Authentication | None in the public demo |
| Endpoint | `/mcp` |
| Available tools | 1 |

### Available Tool

#### `search_knowledge_base`

Searches ingested documents using semantic similarity and returns relevant text chunks with source metadata.

**Tool arguments**

```json
{
  "query": "What is React?",
  "topK": 3
}
```

| Parameter | Type | Required | Description |
|---|---|---|---|
| query | string | Yes | Search query or question |
| topK | integer | No | Number of chunks, 1–10; default 3 |

### Connect an MCP-Compatible Client

Use the following remote MCP server URL:

```text
https://rag-knowledge-assistant-ecru.vercel.app/mcp
```

Select Streamable HTTP as the transport and no authentication where supported.

Discover the `search_knowledge_base` tool and execute a search.

Custom MCP integration availability depends on the AI host and account configuration.

### Test Locally with MCP Inspector

```bash
npx @modelcontextprotocol/inspector
```

Select Streamable HTTP and enter:

```text
http://localhost:5000/mcp
```

### REST vs MCP

| Feature | REST API | MCP |
|---|---|---|
| Interface | React application | External AI host |
| Retrieval | Shared retrieval engine | Shared retrieval engine |
| Embedding model | Transformers.js | Transformers.js |
| Vector database | pgvector | pgvector |
| Generation | Google Gemini | External AI host |
| Gemini API usage | Yes | No |

The MCP tool returns retrieved context. It does not call Gemini to generate an answer.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| UI Library | Material UI |
| Routing | React Router |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Embeddings | Hugging Face Transformers.js |
| Embedding Model | all-MiniLM-L6-v2 |
| Database | PostgreSQL |
| Vector Search | pgvector |
| LLM | Google Gemini |
| PDF Processing | pdf-parse |
| Webpage Extraction | Cheerio |
| File Upload | Multer |
| MCP | Model Context Protocol SDK |
| Input Validation | Zod |
| Database Hosting | Neon |
| Application Hosting | Vercel |
| Local Database | Docker |

---

## 📁 Project Structure

```text
rag-knowledge-assistant/
│
├── backend/
│   ├── api/
│   │   └── index.js
│   │
│   ├── src/
│   │   ├── server.js
│   │   ├── db.js
│   │   ├── chunker.js
│   │   ├── embeddings.js
│   │   ├── ingest.js
│   │   ├── retrieve.js
│   │   ├── generate.js
│   │   ├── rag.js
│   │   ├── pdf-loader.js
│   │   ├── url-loader.js
│   │   └── mcp-server.js
│   │
│   ├── package.json
│   └── vercel.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── ragApi.js
│   │   │
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── SourceCard.jsx
│   │   │   └── DocumentUpload.jsx
│   │   │
│   │   ├── pages/
│   │   │   └── ArchitecturePage.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vercel.json
│
└── README.md
```

---

## ⚙️ Local Development Setup

### Prerequisites

- Node.js 22.12+ or a compatible newer LTS release
- npm
- Git
- Docker Desktop, or a PostgreSQL instance with pgvector
- Google Gemini API key

### Step 1 — Clone the Repository

```bash
git clone https://github.com/rashidazam/rag-knowledge-assistant.git

cd rag-knowledge-assistant
```

### Step 2 — Start PostgreSQL with pgvector

```bash
docker run -d --name rag-postgres -e POSTGRES_USER=raguser -e POSTGRES_PASSWORD=local_dev_password -e POSTGRES_DB=ragdb -p 127.0.0.1:5432:5432 -v rag_pgdata:/var/lib/postgresql/data pgvector/pgvector:pg17
```

The example credentials are for local development only.

Connect to the database:

```bash
docker exec -it rag-postgres psql -U raguser -d ragdb
```

### Step 3 — Initialize Database Schema

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS document_chunks (
    id SERIAL PRIMARY KEY,
    document_id INTEGER NOT NULL
        REFERENCES documents(id) ON DELETE CASCADE,
    chunk_index INTEGER NOT NULL,
    content TEXT NOT NULL,
    embedding VECTOR(384) NOT NULL
);
```

### Database Relationship

```mermaid
erDiagram
    DOCUMENTS ||--o{ DOCUMENT_CHUNKS : contains

    DOCUMENTS {
        integer id PK
        text title
        timestamptz created_at
    }

    DOCUMENT_CHUNKS {
        integer id PK
        integer document_id FK
        integer chunk_index
        text content
        vector embedding
    }
```

### Step 4 — Configure the Backend

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USER=raguser
DB_PASSWORD=local_dev_password
DB_NAME=ragdb

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model

DISABLE_INGESTION=false
```

Obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/).

Choose a generation model that is available to your API key.

Alternatively, use a hosted PostgreSQL database such as Neon:

```env
DATABASE_URL=your_postgresql_connection_string
```

When `DATABASE_URL` is provided, it takes precedence over the individual local database settings.

Initialize the database schema on the hosted database before running the backend.

Never commit real API keys or database credentials.

### Step 5 — Start the Backend

From the `backend` directory:

```bash
node src/server.js
```

Backend URL:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

The embedding model may be downloaded during the first embedding request. Subsequent inference can reuse the cached model files.

### Step 6 — Configure the Frontend

Open a separate terminal from the repository root:

```bash
cd frontend
npm install
```

Create a `frontend/.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

To explore the architecture guide:

```text
http://localhost:5173/architecture
```

---

## 📡 REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/documents` | Ingest plain text |
| POST | `/api/documents/pdf` | Upload a PDF document |
| POST | `/api/documents/url` | Ingest webpage content |
| POST | `/api/ask` | Ask a question using RAG |
| POST | `/mcp` | MCP protocol endpoint |

### Ingest a Text Document

```http
POST /api/documents
Content-Type: application/json
```

```json
{
  "title": "React Notes",
  "content": "React is a JavaScript library for building user interfaces using reusable components."
}
```

### Ingest a Webpage

```http
POST /api/documents/url
Content-Type: application/json
```

```json
{
  "url": "https://react.dev/learn"
}
```

### Ingest a PDF

```http
POST /api/documents/pdf
Content-Type: multipart/form-data
```

Form field: `file`

Maximum file size: 4 MB.

PDFs must contain extractable text. OCR for scanned documents is not implemented in Version 1.

### Ask a Question

```http
POST /api/ask
Content-Type: application/json
```

```json
{
  "question": "What is React?"
}
```

### Example Response

```json
{
  "question": "What is React?",
  "answer": "React is a JavaScript library for building user interfaces. [Source 1]",
  "sources": [
    {
      "sourceId": 1,
      "document": "React Notes",
      "content": "React is a JavaScript library for building user interfaces using reusable components.",
      "similarity": 0.91
    }
  ]
}
```

The response above is illustrative. Actual retrieval results and similarity scores depend on the ingested documents and question.

---

## 📚 Interactive RAG Learning Guide

The application includes a dedicated architecture page designed for developers who want to understand RAG from first principles.

[Explore the Interactive Architecture Guide](https://rag-knowledge-assistant-86q6.vercel.app/architecture)

### Topics Covered

- Overall system architecture
- Document ingestion
- Text extraction and normalization
- Chunking and overlap
- Embedding generation
- Vector database storage
- Semantic retrieval
- Cosine similarity
- Top-K retrieval
- Prompt augmentation
- LLM-based answer generation
- Source attribution
- MCP integration
- Cloud deployment

The interactive playgrounds allow users to experiment with chunk sizes, overlap, vector angles, and Top-K values.

These demonstrations run entirely on the client side and do not modify backend settings or consume LLM API tokens.

---

## ☁️ Cloud Deployment

```mermaid
flowchart TD
    BROWSER["Browser"] --> FRONT["Vercel Frontend"]
    FRONT <-->|REST API| BACK["Vercel Backend"]

    HOST["External MCP Host"] <-->|Streamable HTTP| BACK

    BACK <--> NEON[("Neon PostgreSQL + pgvector")]
    BACK <--> GEMINI["Google Gemini API"]
```

### Frontend

- Platform: Vercel
- Root directory: `frontend`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Environment variable:

```env
VITE_API_BASE_URL=https://your-backend-domain.vercel.app/api
```

### Backend

- Platform: Vercel
- Root directory: `backend`
- Runtime: Node.js

Environment variables:

```env
DATABASE_URL=your_neon_connection_string
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
DISABLE_INGESTION=true
```

For a public demo, disabling unauthenticated ingestion is recommended. Documents can still be ingested through a trusted local backend connected to the same database.

### Database

- Platform: Neon
- Engine: PostgreSQL
- Extension: pgvector

Both the REST API and MCP server are hosted within the same backend deployment.

---

## ⚠️ Current Limitations

Version 1 focuses on the fundamentals of RAG engineering.

- Fixed word-based chunking strategy
- Fixed Top-K retrieval for the chat pipeline
- No minimum similarity threshold
- No hybrid search or reranking
- No persistent conversational retrieval
- No automated grounding or answer evaluation
- Limited document management
- No OCR support
- Shared knowledge base without user isolation
- Public MCP endpoint without authentication

The application is an educational prototype, not a production-ready system.

Do not upload private, confidential, or sensitive documents to the public demo. Ingested text may be accessible through the REST API and MCP server.

Authentication, authorization, rate limiting, stronger URL-fetch security, and resource controls are required before production use.

---

## 🚀 Roadmap

### Version 1.0 — RAG Fundamentals

- [x] Document ingestion
- [x] PDF, URL, and text support
- [x] Word-based chunking and overlap
- [x] Local embedding generation
- [x] PostgreSQL and pgvector integration
- [x] Cosine similarity search
- [x] Context-grounded answer generation
- [x] Source attribution
- [x] MCP server implementation
- [x] ChatGPT integration
- [x] Interactive architecture guide
- [x] Cloud deployment

### Version 2.0 — Advanced RAG

- [ ] Recursive and semantic chunking
- [ ] Persistent document management
- [ ] Document metadata and filtering
- [ ] Hybrid search
- [ ] Reranking
- [ ] Similarity thresholds
- [ ] Conversational RAG
- [ ] Query rewriting
- [ ] Intelligent LLM fallback
- [ ] RAG evaluation and observability
- [ ] Vector indexing and retrieval optimization
- [ ] Embedding caching and batch processing
- [ ] Authentication and authorization
- [ ] Rate limiting and security improvements
- [ ] Extended MCP capabilities

---

## 🎯 What I Learned

Building this project provided hands-on experience with:

- Retrieval-Augmented Generation architecture
- Transformer-based text embeddings
- Vector representations and semantic similarity
- PostgreSQL vector search
- Document processing and chunking strategies
- Prompt engineering and context grounding
- LLM API integration
- Model Context Protocol
- Full-stack AI application development
- Serverless deployment and cloud databases

The goal was not simply to build another chatbot, but to understand the engineering behind modern AI-powered knowledge systems.

---

## 🤝 Feedback and Contributions

Feedback, suggestions, and discussions are welcome.

If you find a bug or have an idea for improving the retrieval pipeline, feel free to open an issue or submit a pull request.

---

## 👨‍💻 Author

**Md Rashid Azam**

Software Engineer | React.js | JavaScript | Generative AI

[GitHub](https://github.com/rashidazam)

---

## ⭐ Support

If you find this project helpful or useful for learning RAG, consider giving the repository a star.

**Learning AI by building real systems, one project at a time.**
