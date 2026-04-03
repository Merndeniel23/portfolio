import ProjectCard from "@/components/ProjectCard";
import PricingCard from "@/components/PricingCard";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import pageStyles from "../page.module.css";

export default function Projects() {
  const projects = [
    { title: "Lumina E-Commerce", description: "Responsive architecture utilizing Next.js, featuring seamless stripe checkout flows and an intuitive user cart.", imageSrc: "/ecommerce_project.png", link: "#" },
    { title: "Nexus Dashboard", description: "B2B SaaS dashboard built for heavy data processing, rendering real-time KPI metrics in SVG chart libraries.", imageSrc: "/dashboard_project.png", link: "#" },
    { title: "Vibe Social", description: "Full-stack mobile-first web app with a responsive feed layout, live WebSocket chat functionality, and user profiles.", imageSrc: "/social_project.png", link: "#" }
  ];

  const packages = [
    { title: "Basic", price: "99", isFeatured: false, features: ["5 Pages Website", "Mobile Responsive", "Contact Form", "Basic SEO Optimization"] },
    { title: "Standard", price: "199", isFeatured: true, features: ["10 Pages Website", "Mobile Responsive", "CMS Integration", "Advanced SEO Optimization", "E-commerce Support"] },
    { title: "Premium", price: "299", isFeatured: false, features: ["Unlimited Pages", "Custom Web App", "Database Architecture", "Priority Support", "Maintenance Package"] }
  ];

  return (
    <>
      <div className={`container ${styles.pageHeader}`}>
        <h1 className={styles.pageTitle}>Projects / Services</h1>
        <div className="grid grid-cols-3">
          {projects.map((proj, i) => (
            <ProjectCard key={i} {...proj} />
          ))}
        </div>
      </div>

      <section className={`container ${styles.section}`}>
        <h2 className="section-title">Featured Project</h2>
        <div className={styles.featuredProject}>
          <div className={styles.featuredImage}>
            <Image src="/dashboard_project.png" alt="Nexus Dashboard Showcase" fill style={{objectFit: 'cover'}} />
          </div>
          <div className={styles.featuredContent}>
            <span className={styles.featuredSubtitle}>Case Study</span>
            <h3 className={styles.featuredTitle}>Nexus Analytics</h3>
            <p className={styles.featuredDesc}>Taking complex datasets and delivering actionable insights through an elegant, dark-mode optimized admin panel. The Nexus system improved client reporting speed by 40% using highly optimized server-side rendering pipelines.</p>
            <div className={styles.techStack}>
              Technologies: <span>React, Next.js, Node.js, CSS Modules, Chart.js</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2 className="section-title">Project Packages</h2>
        <div className="grid grid-cols-3">
          {packages.map((pkg, i) => (
            <PricingCard key={i} {...pkg} />
          ))}
        </div>
      </section>

      <section className={pageStyles.ctaSection}>
        <div className={`container ${pageStyles.ctaInner}`}>
          <div className={pageStyles.ctaText}>
            <h2>Have a project in mind?</h2>
            <p>Let's collaborate to build something outstanding.</p>
          </div>
          <Link href="/contact" className="btn btn-outline">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
