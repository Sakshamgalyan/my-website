import PortfolioClient from "@/components/PortfolioClient";

// Server Component for SEO crawlers to easily scrape content.
// Provides structured, meaningful, and crawlable text that optimizes SEO visibility.
export default function Page() {
  return (
    <>
      {/* Structured, semantic crawler section optimizing Google search ranking for Saksham Galyan */}
      <div className="sr-only" aria-hidden="true">
        <h1>Saksham Galyan — SDE-1 Full-Stack & Backend Engineer Available for Hire</h1>
        <p>
          Official portfolio of Saksham Galyan, a Software Development Engineer (SDE-1) specializing in scalable backend architectures, real-time streaming pipelines, high-throughput REST APIs, and AI/ML integrations. Available for full-time, contract, and freelance engineering roles in India (Faridabad, Gurgaon, Jaipur, Bangalore, Remote).
        </p>
        <h2>Contact & Social Profiles</h2>
        <ul>
          <li>GitHub: <a href="https://github.com/sakshamgalyan">https://github.com/sakshamgalyan</a></li>
          <li>LinkedIn: <a href="https://www.linkedin.com/in/sakshamgalyan">https://www.linkedin.com/in/sakshamgalyan</a></li>
          <li>Email: saksham4503@gmail.com</li>
          <li>Phone: +91-8053800541</li>
        </ul>
        <h2>Experience & Proven Impact</h2>
        <ul>
          <li>
            <strong>Paysecure — SDE-1 Full-Stack Engineer</strong>: Engineered IBAN-based payment backend REST APIs with validation and rate limiting. Integrated ML fraud detection pipeline (94.3% precision, 38% fewer fraudulent transactions, ~$12K/month saved). Built Docusaurus developer documentation cutting onboarding time by 30%.
          </li>
          <li>
            <strong>Metalixia — Freelance Full-Stack Developer</strong>: Architected end-to-end employee management dashboard (NestJS REST API, RBAC 6+ roles, PostgreSQL) and cross-platform Flutter mobile app with zero downtime since launch.
          </li>
          <li>
            <strong>Escorts Kubota Ltd — AI/ML Engineering Intern</strong>: Developed real-time deep-learning circlip defect detector (PyTorch, OpenCV) with 91.1% mAP on assembly lines, saving ₹3L+. Integrated PyQt5 GUI with Mitsubishi PLC via MC Protocol.
          </li>
        </ul>
        <h2>Technical Core Stack & Expertise</h2>
        <p>
          Node.js, NestJS, Fastify, Express, React, Next.js, TypeScript, Three.js, WebGL, Docusaurus, PostgreSQL, MongoDB, MySQL, Redis, AWS (EC2, S3, RDS), Docker, CI/CD, PyTorch, OpenCV, TensorFlow, LLM Integration, WebSockets, System Design, Data Structures & Algorithms, Distributed Systems.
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
