import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  height: 100vh;
  padding: 0;

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    margin-bottom: 20px;
    border-radius: 20px;
    background-color: var(--light-navy);
    border: 1px solid rgba(100, 255, 218, 0.25);
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-xs);

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--green);
      box-shadow: 0 0 8px var(--green);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(100, 255, 218, 0.7);
      }
      70% {
        transform: scale(1);
        box-shadow: 0 0 0 6px rgba(100, 255, 218, 0);
      }
      100% {
        transform: scale(0.95);
        box-shadow: 0 0 0 0 rgba(100, 255, 218, 0);
      }
    }
  }

  h1 {
    margin: 0 0 20px 4px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 480px) {
      margin: 0 0 15px 2px;
    }
  }

  h2 {
    color: var(--lightest-slate);
  }

  h3 {
    margin-top: 5px;
    color: var(--slate);
    line-height: 1.1;
  }

  p {
    margin: 20px 0 0;
    max-width: 620px;
    font-size: var(--fz-lg);
    line-height: 1.5;

    .highlight {
      color: var(--lightest-slate);
      font-weight: 500;
    }

    .accent-tag {
      color: var(--green);
    }
  }

  .cta-group {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    margin-top: 40px;

    .primary-btn {
      ${({ theme }) => theme.mixins.bigButton};
    }

    .secondary-btn {
      ${({ theme }) => theme.mixins.smallButton};
      padding: 18px 24px;
      font-size: var(--fz-sm);
      border-color: var(--slate);
      color: var(--lightest-slate);

      &:hover,
      &:focus {
        border-color: var(--green);
        color: var(--green);
      }
    }
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const badge = (
    <div className="status-badge">
      <span className="status-dot"></span>
      <span>Seeking 2027 PFE Internship • AI &amp; Data Science</span>
    </div>
  );

  const one = <h1>Hi, my name is</h1>;
  const two = <h2 className="big-heading">Abdessamad Lahlaoui.</h2>;
  const three = <h3 className="big-heading">AI &amp; Data Science Engineer.</h3>;
  const four = (
    <>
      <p>
        Building intelligent systems, engineering data-driven solutions, and exploring the
        intersection of machine learning and modern AI.
      </p>
      <p style={{ marginTop: '14px', fontSize: 'var(--fz-md)', color: 'var(--slate)' }}>
        Final-year engineering student at <span className="highlight">ENSA Agadir</span>, Morocco.
        Experienced in shipping production-style{' '}
        <span className="accent-tag">RAG architectures</span>, LLM-powered reasoning systems, and
        distributed <span className="accent-tag">Big Data pipelines</span> with FastAPI, Spark,
        Kafka, and Celery.
      </p>
    </>
  );

  const five = (
    <div className="cta-group">
      <a className="primary-btn" href="#projects">
        Explore Projects
      </a>
      <a className="secondary-btn" href="/resume.pdf" target="_blank" rel="noreferrer">
        Download CV / Resume
      </a>
    </div>
  );

  const items = [badge, one, two, three, four, five];

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i + 1}00ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
