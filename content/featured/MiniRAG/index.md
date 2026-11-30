---
date: '2026-04-01'
title: 'Mini RAG API — Production Conversational RAG Engine'
cover: './demo.png'
github: 'https://github.com/Abdessamadlhaloui/mini_RAG_From_notebooks_to_the_PRODUCTION'
external: 'https://github.com/Abdessamadlhaloui/mini_RAG_From_notebooks_to_the_PRODUCTION'
tech:
  - FastAPI
  - Python
  - LangChain
  - ChromaDB
  - MongoDB
  - Redis
  - Celery
  - Docker
---

An asynchronous, production-hardened conversational RAG engine featuring multi-turn conversation persistence, ChromaDB vector search with metadata filtering, and two-tier caching (in-memory LRU L1 cache + Redis distributed L2 cache). Hardened with HMAC-based API key authentication, Redis rate limiting, Celery background ingestion workers, and structured X-Request-ID request tracing.
