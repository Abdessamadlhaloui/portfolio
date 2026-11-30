import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledEducationSection = styled.section`
  max-width: 900px;

  .timeline {
    position: relative;
    margin-top: 40px;
    padding-left: 30px;
    border-left: 2px solid var(--lightest-navy);

    @media (max-width: 480px) {
      padding-left: 20px;
    }
  }

  .timeline-item {
    position: relative;
    margin-bottom: 40px;

    &:last-child {
      margin-bottom: 0;
    }

    &:before {
      content: '';
      position: absolute;
      left: -37px;
      top: 5px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background-color: var(--green);
      box-shadow: 0 0 10px var(--green);

      @media (max-width: 480px) {
        left: -27px;
      }
    }

    .degree-title {
      font-size: var(--fz-xl);
      font-weight: 600;
      color: var(--lightest-slate);
      margin-bottom: 5px;

      span.school {
        color: var(--green);
      }
    }

    .meta {
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
      color: var(--light-slate);
      margin-bottom: 12px;
    }

    .desc {
      color: var(--slate);
      font-size: var(--fz-md);
      line-height: 1.5;
    }
  }

  .cert-heading {
    margin-top: 60px;
    margin-bottom: 25px;
    font-size: var(--fz-xl);
    color: var(--lightest-slate);
    font-family: var(--font-mono);
    display: flex;
    align-items: center;

    &:before {
      content: '▹';
      margin-right: 10px;
      color: var(--green);
    }
  }

  .cert-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 16px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  .cert-card {
    background-color: var(--light-navy);
    border: 1px solid var(--lightest-navy);
    border-radius: var(--border-radius);
    padding: 20px 22px;
    transition: var(--transition);

    &:hover {
      transform: translateY(-4px);
      border-color: rgba(100, 255, 218, 0.4);

      .cert-title {
        color: var(--green);
      }
    }

    .cert-issuer {
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      color: var(--green);
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .cert-title {
      font-size: var(--fz-md);
      font-weight: 600;
      color: var(--lightest-slate);
      margin-bottom: 8px;
      transition: var(--transition);
      line-height: 1.3;
    }

    .cert-meta {
      display: flex;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: var(--fz-xxs);
      color: var(--slate);
      margin-top: 10px;
      padding-top: 10px;
      border-top: 1px dashed rgba(136, 146, 176, 0.2);

      .cred-id {
        color: var(--light-slate);
      }
    }
  }
`;

const Education = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const degrees = [
    {
      degree: 'State Engineering Degree — Data Science, Big Data & Artificial Intelligence',
      school: 'École Nationale des Sciences Appliquées d’Agadir (ENSA Agadir)',
      period: 'October 2024 – June 2027 (Expected)',
      location: 'Agadir, Morocco',
      details:
        'Specializing in Deep Learning, NLP, Distributed Systems (Spark, Kafka, Hadoop), Advanced Machine Learning, Database Architecture, and Production ML Systems.',
    },
    {
      degree: 'Preparatory Cycle (Cycle Préparatoire Intégré) — Mathematics & Physics',
      school: 'École Nationale des Sciences Appliquées d’Agadir (ENSA Agadir)',
      period: 'September 2022 – June 2024',
      location: 'Agadir, Morocco',
      details:
        'Rigorous foundational training in Linear Algebra, Multivariable Calculus, Numerical Analysis, Differential Equations, Classical Physics, and Algorithmic Thinking in C.',
    },
  ];

  const certifications = [
    {
      title: 'IBM Machine Learning Professional Certificate',
      issuer: 'IBM',
      date: 'March 2026',
      id: 'L6M648ERCX39',
    },
    {
      title: 'Neo4j: Cypher, GDS, GraphQL, LLM & Knowledge Graphs for RAG',
      issuer: 'Packt',
      date: 'March 2026',
      id: 'AFG9H02UX8U3',
    },
    {
      title: 'Oracle PL/SQL 21c: Programming & Triggers',
      issuer: 'EDUCBA',
      date: 'February 2026',
      id: 'BBVW840M0C8L',
    },
    {
      title: 'Hands-on Introduction to Linux Commands and Shell Scripting',
      issuer: 'IBM',
      date: 'February 2026',
      id: 'OGD4INBNYQT5',
    },
  ];

  return (
    <StyledEducationSection id="education" ref={revealContainer}>
      <h2 className="numbered-heading">Education &amp; Credentials</h2>

      <div className="timeline">
        {degrees.map((deg, i) => (
          <div key={i} className="timeline-item">
            <h3 className="degree-title">
              {deg.degree} <br />
              <span className="school">@ {deg.school}</span>
            </h3>
            <div className="meta">
              {deg.period} &bull; {deg.location}
            </div>
            <p className="desc">{deg.details}</p>
          </div>
        ))}
      </div>

      <h3 className="cert-heading">Licenses &amp; Professional Certifications</h3>
      <div className="cert-grid">
        {certifications.map((cert, idx) => (
          <div key={idx} className="cert-card">
            <div className="cert-issuer">{cert.issuer}</div>
            <div className="cert-title">{cert.title}</div>
            <div className="cert-meta">
              <span>Issued: {cert.date}</span>
              <span className="cred-id">ID: {cert.id}</span>
            </div>
          </div>
        ))}
      </div>
    </StyledEducationSection>
  );
};

export default Education;
