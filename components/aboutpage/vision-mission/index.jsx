"use client"
import React from 'react';
import './vision-mission.scss';
import { Container } from 'react-bootstrap';
import visionMissionData from './vision-mission-data.json'; 

const VisionMission = () => {
  const { intro, goals, footer } = visionMissionData.visionMission;

  return (
    <Container className="vision-mission-container mt-4 px-4 px-md-0">
      <section className="vision-mission-intro">
        <h1 className="vision-mission-title">{intro.title}</h1>
        <h2 className="vision-mission-subtitle">{intro.subtitle}</h2>
        <p className="vision-mission-text">{intro.text}</p>
      </section>

      <section className="vision-mission-goals d-flex flex-column flex-md-row justify-content-center gap-2 gap-md-5">
        {goals.map((goal, index) => (
          <article key={index} className="goal">
            <p className="goal-text opacity-75">{goal.text}</p>
          </article>
        ))}
      </section>

      <hr className="vision-mission-separator mb-3" />
      <footer className="vision-mission-footer mt-5 mb-3">
        <i>{footer}</i>
      </footer>
    </Container>
  );
};

export default VisionMission;