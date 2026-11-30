---
title: 'Architecting Real-Time Document Ingestion with Kafka & Spark Structured Streaming'
description: 'How to scale high-throughput document processing, chunking, and embedding generation across distributed worker nodes.'
date: '2026-03-25'
slug: '/pensieve/streaming-spark-kafka'
tags:
  - Data Engineering
  - Apache Spark
  - Apache Kafka
  - Streaming
---

Enterprise knowledge repositories receive hundreds of incoming documents per hour in diverse formats: PDFs, scanned images, Excel spreadsheets, and Word documents. Centralizing this ingestion flow requires a decoupled, fault-tolerant message pipeline.

### Decoupling with Apache Kafka

Incoming ingestion events from REST endpoints are published directly to partitioned Kafka topics, buffering burst traffic without blocking API worker threads.

### Distributed Transformation with Spark Structured Streaming

Using Apache Spark Structured Streaming, we process document batches across worker nodes:

1. **Extraction**: Parsing PDF streams, tabular rows from XLSX, and running OCR on embedded images.
2. **Text Normalization & Chunking**: Semantic chunking respecting sentence and section boundaries.
3. **Distributed Vectorization**: Batch embedding generation with hardware-accelerated nodes.
4. **Coordinated Write**: Synchronous indexing to Qdrant vector store and relational metadata stores.

This architecture scales horizontally with data volume while providing checkpointing and recovery guarantees against node failures.
