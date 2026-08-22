import PortfolioClient from "@/components/PortfolioClient";

// Server Component for SEO crawlers to easily scrape content.
// Provides structured, meaningful, and crawlable text that optimizes SEO visibility.
export default function Page() {
  return (
    <>
      {/* Structured, semantic crawler section optimizing search ranking for Saksham Galyan */}
      <div className="sr-only" aria-hidden="true">
        <h1>Saksham Galyan — SDE-1 Full-Stack & Backend Engineer Available for Hire</h1>
        <p>
          Official portfolio of Saksham Galyan (https://saksham.galyan.in), a Full-Stack Software Development Engineer (SDE-1) specializing in Node.js, NestJS, React, Next.js, TypeScript, PostgreSQL, AWS, and AI/ML integrations. Available for full-time engineering roles.
        </p>

        <h2>Site Navigation & Portfolio Sections</h2>
        <ul>
          <li><a href="/projects">Featured Engineering Projects & Case Studies</a></li>
          <li><a href="/experience">Work Experience & Career Timeline</a></li>
          <li><a href="/skills">Technical Skills & Architecture Stack</a></li>
          <li><a href="/about">About Saksham Galyan & Education</a></li>
          <li><a href="/contact">Contact & Hire Saksham Galyan</a></li>
          <li><a href="/api/public/resume/download">Download Official Resume (PDF)</a></li>
        </ul>

        <h2>Contact & Social Profiles</h2>
        <ul>
          <li>Website: <a href="https://saksham.galyan.in">https://saksham.galyan.in</a></li>
          <li>GitHub: <a href="https://github.com/sakshamgalyan">https://github.com/sakshamgalyan</a></li>
          <li>LinkedIn: <a href="https://www.linkedin.com/in/sakshamgalyan">https://www.linkedin.com/in/sakshamgalyan</a></li>
          <li>Email: saksham4503@gmail.com</li>
          <li>Phone: +91-8053800541</li>
        </ul>

        <h2>Experience & Proven Impact</h2>
        <ul>
          <li>
            <strong>Paysecure — SDE-1 (Full-Stack Engineer (Frontend-Leaning))</strong>: Built and published internal React component library as a private NPM package with Storybook + Chromatic. Migrated 5+ business modules from Thymeleaf to React/TypeScript. Architected Docusaurus + OpenAPI developer portal. Delivered end-to-end IBAN payment workflow APIs.
          </li>
          <li>
            <strong>Metalixia — Freelance Full-Stack Developer</strong>: Architected end-to-end employee management dashboard (NestJS REST API with RBAC 6+ roles, PostgreSQL) and cross-platform Flutter mobile app with zero downtime since launch.
          </li>
          <li>
            <strong>Escorts Kubota Ltd — AI/ML Engineering Intern</strong>: Developed real-time deep-learning circlip defect detector (PyTorch, OpenCV) with 91.1% mAP on assembly lines, replacing manual QC and saving 3L+(INR). Integrated PyQt5 GUI with Mitsubishi PLC via MC Protocol.
          </li>
        </ul>

        <h2>Technical Core Stack & Expertise</h2>
        <p>
          React.js, Next.js, TypeScript, Redux/Context, styled-components, Three.js, WebGL, Docusaurus, Node.js, NestJS, Express.js, Java Spring Boot, REST APIs, WebSockets (Socket.io), JWT, OAuth 2.0, Rate Limiting, FFmpeg, Flutter, Dart, MongoDB, MySQL, PostgreSQL, AWS (EC2, S3, RDS), Docker, CI/CD, PyTorch, OpenCV, TensorFlow, LLM Integration, System Design (LLD/HLD), DSA (C++), Multithreading, Distributed Systems, DBMS.
        </p>

        <h2>Education</h2>
        <p>
          B.Sc. in Robotics and Artificial Intelligence from J.C. Bose University of Science and Technology, YMCA (Faridabad, Haryana, India).
        </p>
      </div>

      <PortfolioClient />
    </>
  );
}
