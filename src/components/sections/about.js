import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;

const StyledText = styled.div`
  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(140px, 220px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;

const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--green);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      mix-blend-mode: multiply;
      filter: grayscale(100%) contrast(1);
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--navy);
      mix-blend-mode: screen;
    }

    &:after {
      border: 2px solid var(--green);
      top: 14px;
      left: 14px;
      z-index: -1;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skills = [
    'Python & Scikit-learn',
    'RAG & LangChain',
    'Apache Spark & PySpark',
    'Apache Kafka & Airflow',
    'FastAPI, Celery & Redis',
    'Qdrant & ChromaDB',
    'PostgreSQL & Neo4j',
    'Docker & CI/CD Pipelines',
  ];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Hello! I’m Abdessamad Lahlaoui, a final-year AI &amp; Data Science engineering student
              at{' '}
              <a href="https://ensa-agadir.ac.ma/" target="_blank" rel="noreferrer">
                ENSA Agadir
              </a>{' '}
              in Morocco. My engineering journey began with two intensive years in preparatory
              classes (Mathematics &amp; Physics), cultivating strong mathematical foundations that
              now fuel my passion for machine learning, deep learning, and distributed computing.
            </p>

            <p>
              I specialize in designing and shipping production-style intelligent systems — from
              real-time document ingestion and hybrid RAG search architectures to asynchronous
              fraud-detection engines powered by open-weight LLMs (such as LLaMA 3-70B on Groq). I
              have interned at <span style={{ color: 'var(--green)' }}>HouXplore</span> (AI-powered
              HR Tech) building anti-fraud semantic verification engines and at{' '}
              <span style={{ color: 'var(--green)' }}>Base App</span> contributing to data
              engineering workstreams and analytical reliability.
            </p>

            <p>
              My goal is to bridge the gap between machine learning research and resilient software
              engineering. I am currently seeking a <strong>2027 PFE internship</strong>{' '}
              (End-of-Studies Project) in AI, Data Science, or Machine Learning Engineering.
            </p>

            <p>Here are a few core technologies I work with regularly:</p>
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/me.jpg"
              width={500}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Abdessamad Lahlaoui"
            />
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
