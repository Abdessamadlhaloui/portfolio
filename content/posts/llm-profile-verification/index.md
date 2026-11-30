---
title: 'Detecting CV and LinkedIn Inconsistencies with LLaMA 3-70B on Groq'
description: 'Building an asynchronous fraud-detection pipeline that semantically audits professional claims and cross-references employment histories.'
date: '2026-02-14'
slug: '/pensieve/llm-profile-verification'
tags:
  - LLMs
  - NLP
  - Groq
  - Asynchronous
---

Recruitment verification traditionally relies on manual spot checks of candidate resumes against professional profiles. Automating this at scale requires semantic understanding capable of distinguishing between legitimate synonyms and fraudulent misrepresentations.

### The Verification Workflow

1. **Entity Extraction**: Parsing CV documents into structured timelines with employer names, tenure boundaries, and primary achievements.
2. **Profile Scraping**: Capturing structured profile data via authenticated browser extensions.
3. **Semantic Alignment**: Evaluating candidate assertions using LLaMA 3-70B executed on Groq LPU hardware for ultra-fast response times.
4. **Discrepancy Scoring**: Calculating a composite confidence score penalizing overlapping conflicting full-time roles, exaggerated titles, and mismatched dates.
5. **Asynchronous Queues**: Managing verification requests across Celery worker pools to ensure sub-minute turnaround times without degrading backend response latency.
