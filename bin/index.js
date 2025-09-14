#!/usr/bin/env node

import chalk from 'chalk';

// Define themed colors
const theme = {
  primary: chalk.hex('#00A6ED'),   // A nice blue for the name
  secondary: chalk.hex('#FFA500'), // Orange for headings
  tertiary: chalk.hex('#C0C0C0'),  // Silver/Gray for details
  text: chalk.white,
  dim: chalk.dim,
};

const resume = `
${theme.primary.bold('Mritunjay Sharma')}
${theme.text('Rajasthan, India')} | ${theme.tertiary('+91 6378768400')} | ${theme.tertiary('mritunjaypandey0789@gmail.com')}
${theme.tertiary('Portfolio: [Your Portfolio Link]')} | ${theme.tertiary('LinkedIn: /in/[your-linkedin-id]')} | ${theme.tertiary('GitHub: @[your-github-id]')}

${theme.secondary.bold.underline('PROFESSIONAL SUMMARY')}
${theme.text('Backend Engineer with 3+ years of experience building scalable, real-time systems using Python (FastAPI, Django). Skilled in designing REST APIs, optimizing with Redis & Celery, and deploying services using Docker & Kubernetes. Experienced in WebSockets and integrating LLM-powered modules.')}

${theme.secondary.bold.underline('TECHNICAL SKILLS')}
- ${theme.text.bold('Languages:')}      ${theme.tertiary('Python, C/C++, JAVA')}
- ${theme.text.bold('Frameworks:')}     ${theme.tertiary('Flask, Django, FastAPI')}
- ${theme.text.bold('ML Frameworks:')}  ${theme.tertiary('Tensorflow, PyTorch')}
- ${theme.text.bold('DevOps & API:')}   ${theme.tertiary('Git, Docker, Kubernetes, Postman')}
- ${theme.text.bold('Tools:')}          ${theme.tertiary('GitHub, GitLab, Jenkins')}
- ${theme.text.bold('Databases:')}      ${theme.tertiary('MySQL, PostgreSQL, MongoDB')}

${theme.secondary.bold.underline('EXPERIENCE')}
${theme.primary.bold('Backend Engineer')} @ ${theme.text('Neurabit Solution LLP')}  ${theme.dim('(May 2025 - Present)')}
  - Developed and deployed backend microservices using Python (FastAPI, Django), containerized with Docker, and scaled on Kubernetes.
  - Built real-time communication layers with WebSockets for low-latency data streaming.
  - Integrated AI/LLM-powered modules into production workflows for alerts and reporting.

${theme.primary.bold('AI Engineer')} @ ${theme.text('LivNSense Technologies Pvt Ltd')}  ${theme.dim('(April 2024 - April 2025)')}
  - Designed and developed robust backend systems using Django.
  - Implemented and optimized PostgreSQL database schemas, queries, and stored procedures.
  - Built and maintained RESTful APIs for seamless frontend integration.

${theme.secondary.bold.underline('INTERNSHIPS')}
${theme.primary.bold('Software Developer')} @ ${theme.text('IEEE YEEP')}  ${theme.dim('(May 2021 - August 2021)')}
  - Led development of an IoT-based Remote Healthcare Monitoring System using Arduino and Embedded C.

${theme.secondary.bold.underline('PROJECTS')}
${theme.primary.bold('Real-Time Video Streaming & Incident Detection')} ${theme.dim('(FastAPI, Redis, Celery, WebSockets)')}
  - Built a backend service to process live video feeds, streaming AI/ML inference results via WebSockets.
  - Deployed the system on Azure using Kubernetes for scalability and resilience.
  - Added LLM-powered alert management for intelligent incident summaries.

${theme.primary.bold('Ticket Raising Application')} ${theme.dim('(Django, PostgreSQL)')}
  - Developed a complete backend system for an internal ticketing application with role-based authentication.
  - Built RESTful APIs using Django REST Framework (DRF) for all ticket operations.

${theme.secondary.bold.underline('EDUCATION')}
- ${theme.primary.bold('B.E. in ECE')} - Visvesvaraya Technological University ${theme.dim('(2018 - 2022) | CGPA: 7.1')}
- ${theme.primary.bold('PCM (Class XII)')} - Rajasthan Board of Secondary Education ${theme.dim('(2016 - 2017) | CGPA: 8.9')}
`;

console.log(resume);
