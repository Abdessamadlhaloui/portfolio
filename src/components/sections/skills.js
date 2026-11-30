import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledSkillsSection = styled.section`
  max-width: 1000px;

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 20px;
    margin-top: 50px;

    @media (max-width: 1080px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  .skill-card {
    ${({ theme }) => theme.mixins.boxShadow};
    background-color: var(--light-navy);
    border-radius: var(--border-radius);
    padding: 28px 24px;
    border: 1px solid var(--lightest-navy);
    transition: var(--transition);

    &:hover {
      transform: translateY(-5px);
      border-color: rgba(100, 255, 218, 0.4);

      .card-header h3 {
        color: var(--green);
      }
    }

    .card-header {
      display: flex;
      align-items: center;
      margin-bottom: 18px;

      .icon-tag {
        color: var(--green);
        font-family: var(--font-mono);
        font-size: var(--fz-lg);
        margin-right: 12px;
      }

      h3 {
        margin: 0;
        color: var(--lightest-slate);
        font-size: var(--fz-md);
        font-family: var(--font-mono);
        font-weight: 600;
        letter-spacing: 0.5px;
        transition: var(--transition);
      }
    }

    .skill-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      span {
        display: inline-block;
        padding: 5px 11px;
        background-color: var(--navy);
        border: 1px solid rgba(136, 146, 176, 0.2);
        border-radius: 4px;
        color: var(--light-slate);
        font-family: var(--font-mono);
        font-size: var(--fz-xxs);
        line-height: 1.2;
        transition: var(--transition);

        &:hover {
          color: var(--green);
          border-color: var(--green);
          background-color: var(--green-tint);
        }
      }
    }
  }
`;

const Skills = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skillCategories = [
    {
      title: 'AI, LLMs & RAG',
      icon: '⚡',
      skills: [
        'RAG Architecture',
        'LangChain',
        'Model Context Protocol (MCP)',
        'Text Embeddings',
        'Vector Similarity',
        'Semantic Chunking',
        'BM25 Retrieval',
        'Groq API (LLaMA 3-70B)',
        'Hugging Face API',
      ],
    },
    {
      title: 'Machine Learning & DL',
      icon: '🧠',
      skills: [
        'Scikit-learn',
        'TensorFlow & Keras',
        'XGBoost',
        'Predictive Modeling',
        'Feature Engineering',
        'Exploratory Data Analysis (EDA)',
        'Statistical Modeling',
        'Model Evaluation & Metrics',
        'Linear Optimization',
      ],
    },
    {
      title: 'Big Data & Data Eng',
      icon: '🌊',
      skills: [
        'Apache Spark',
        'PySpark',
        'Apache Kafka',
        'Apache Airflow',
        'Hadoop & HDFS',
        'Structured Streaming',
        'ETL Pipelines',
        'Presidio PII Anonymization',
      ],
    },
    {
      title: 'Programming & Data',
      icon: '💻',
      skills: [
        'Python',
        'SQL & PL/SQL',
        'pandas',
        'NumPy',
        'C (Parallel Programming)',
        'Microsoft Excel',
        'Shell Scripting (Bash)',
      ],
    },
    {
      title: 'Backend & Systems',
      icon: '⚙️',
      skills: [
        'FastAPI',
        'REST APIs',
        'Celery Task Queues',
        'Redis Caching',
        'JWT Auth',
        'Docker & Microservices',
        'CI/CD GitHub Actions',
        'Swagger / OpenAPI',
      ],
    },
    {
      title: 'Databases & Graphs',
      icon: '🗄️',
      skills: [
        'PostgreSQL',
        'MongoDB',
        'Qdrant (Vector DB)',
        'ChromaDB',
        'Neo4j (Cypher, GDS, GraphQL)',
        'Power BI & Analytics',
        'Linux Administration',
        'AWS Cloud Basics',
      ],
    },
  ];

  return (
    <StyledSkillsSection id="skills" ref={revealContainer}>
      <h2 className="numbered-heading">Technical Skills &amp; Ecosystem</h2>

      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-card">
            <div className="card-header">
              <span className="icon-tag">{cat.icon}</span>
              <h3>{cat.title}</h3>
            </div>
            <div className="skill-pills">
              {cat.skills.map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </StyledSkillsSection>
  );
};

export default Skills;
