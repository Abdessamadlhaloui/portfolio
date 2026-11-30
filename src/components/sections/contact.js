import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig, email } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledContactSection = styled.section`
  max-width: 650px;
  margin: 0 auto 100px;
  text-align: center;

  @media (max-width: 768px) {
    margin: 0 auto 50px;
  }

  .overline {
    display: block;
    margin-bottom: 20px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: var(--fz-md);
    font-weight: 400;

    &:before {
      bottom: 0;
      font-size: var(--fz-sm);
    }

    &:after {
      display: none;
    }
  }

  .title {
    font-size: clamp(40px, 5vw, 60px);
    margin-bottom: 20px;
  }

  p {
    font-size: var(--fz-lg);
    line-height: 1.6;
    color: var(--slate);

    strong {
      color: var(--lightest-slate);
    }
  }

  .location-badge {
    margin: 25px 0 10px;
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    color: var(--light-slate);

    span {
      color: var(--green);
    }
  }

  .contact-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 40px;

    .email-link {
      ${({ theme }) => theme.mixins.bigButton};
    }

    .linkedin-link {
      ${({ theme }) => theme.mixins.smallButton};
      padding: 18px 28px;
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

const Contact = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledContactSection id="contact" ref={revealContainer}>
      <h2 className="numbered-heading overline">What’s Next?</h2>

      <h2 className="title">Get In Touch</h2>

      <p>
        I am currently actively seeking a <strong>2027 PFE Internship</strong> (End-of-Studies
        Project) in Artificial Intelligence, Data Science, or Machine Learning Engineering. Whether
        you have an opportunity, want to discuss RAG architecture &amp; distributed systems, or just
        want to connect, my inbox is always open!
      </p>

      <div className="location-badge">
        <span role="img" aria-label="pin">
          📍
        </span>{' '}
        Casablanca &amp; Agadir, Morocco &bull; <span>Open to On-Site, Hybrid &amp; Remote</span>
      </div>

      <div className="contact-buttons">
        <a className="email-link" href={`mailto:${email}`}>
          Say Hello
        </a>
        <a
          className="linkedin-link"
          href="https://www.linkedin.com/in/abdessamad-lahlaoui-315615253/"
          target="_blank"
          rel="noreferrer">
          Connect on LinkedIn
        </a>
      </div>
    </StyledContactSection>
  );
};

export default Contact;
