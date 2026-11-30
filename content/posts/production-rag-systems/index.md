---
title: 'Engineering Production RAG: Two-Tier Caching, Hybrid Search & Reranking'
description: 'A deep dive into building low-latency, scalable Retrieval-Augmented Generation architectures with ChromaDB, Redis, and cross-encoders.'
date: '2026-04-10'
slug: '/pensieve/production-rag-systems'
tags:
  - RAG
  - Vector Search
  - Redis
  - Architecture
---

When transitioning Retrieval-Augmented Generation (RAG) systems from prototype notebooks to high-concurrency production environments, naive similarity search over vector stores quickly encounters two major bottlenecks: **query latency** and **retrieval recall accuracy**.

### 1. Two-Tier Caching: In-Memory LRU + Redis Distributed Layer

In applications where users frequently query the same thematic clusters, hitting the vector store repeatedly for identical or near-identical embeddings is computationally wasteful.

```python
class DualTierCache:
    def __init__(self, redis_client, max_local=512):
        self.l1_cache = LRUCache(maxsize=max_local)
        self.redis = redis_client

    async def get_or_set(self, query_hash: str, fetch_fn):
        if val := self.l1_cache.get(query_hash):
            return val
        if val := await self.redis.get(query_hash):
            self.l1_cache.set(query_hash, val)
            return val
        computed = await fetch_fn()
        await self.redis.setex(query_hash, 3600, computed)
        self.l1_cache.set(query_hash, computed)
        return computed
```

### 2. Hybrid Retrieval: Dense Embeddings + Sparse BM25

Dense embeddings excel at conceptual semantic matching, but frequently struggle with exact keyword matches such as specific model numbers, acronyms, or proper nouns. Combining dense search (e.g., Qdrant or ChromaDB) with sparse lexical search (PostgreSQL BM25 or Elasticsearch) via **Reciprocal Rank Fusion (RRF)** provides significantly higher recall.

### 3. Cross-Encoder Reranking

Bi-encoder representations compress documents into fixed-length vectors, losing fine-grained query-document token interactions. A lightweight cross-encoder reranker applied to the top 20 retrieved candidates restores token-level attention before context injection into the generation prompt.
