import PortfolioClient from "@/components/PortfolioClient";

// Server Component for SEO crawlers to easily scrape content.
// Provides structured, meaningful, and crawlable text that optimizes SEO visibility.
export default function Page() {
  return (
    <>
      {/* Hidden text container containing relevant search keywords for crawler bots */}
      <div className="sr-only" aria-hidden="true">
        <h1>Saksham — SDE-1 Full-Stack & Backend Engineer</h1>
        <p>
          Portfolio of Saksham, a software development engineer building scalable backend systems,
          real-time APIs, distributed pipelines, and cloud infrastructure. Specialize in Node.js, NestJS,
          Next.js, PostgreSQL, Docker, AWS, and AI/ML integrations.
        </p>
        <h2>Experience & Career</h2>
        <ul>
          <li>
            <strong>Paysecure (SDE-1 Full-Stack Engineer)</strong>: Shipped secure IBAN payment backends,
            REST APIs, rate limiters, and ML fraud detection pipelines saving $12K/month.
          </li>
          <li>
            <strong>Metalixia (Freelance Developer)</strong>: Deployed employee dashboard with RBAC and Flutter app.
          </li>
          <li>
            <strong>Escorts Kubota Ltd (AI/ML Intern)</strong>: Designed assembly line circlip defect detector using PyTorch and OpenCV.
          </li>
        </ul>
        <h2>Technical Core Stack</h2>
        <p>Node.js, NestJS, React, Next.js, TypeScript, PostgreSQL, MongoDB, MySQL, Docker, AWS EC2, S3, RDS, PyTorch, OpenCV, System Design.</p>
        <h2>Academic</h2>
        <p>B.Sc. in Robotics and Artificial Intelligence from J.C. Bose University, YMCA (Faridabad, Haryana).</p>
      </div>

      <PortfolioClient />
    </>
  );
}
