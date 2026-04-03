import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import styles from "./page.module.css";

export default function Home() {
  const featuredProjects = [
    { title: "Lumina E-Commerce", description: "A high-performance online storefront with integrated payment processing, real-time inventory management, and a beautiful shopping experience.", imageSrc: "/ecommerce_project.png", link: "/projects" },
    { title: "Nexus Dashboard", description: "A complex enterprise administration panel featuring dynamic analytics charts, secure user management, and a sleek dark mode.", imageSrc: "/dashboard_project.png", link: "/projects" },
    { title: "Vibe Social Network", description: "A modern social media platform allowing users to share updates, engage in real-time chats, and explore a community feed.", imageSrc: "/social_project.png", link: "/projects" }
  ];

  return (
    <>
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Hello, I'm Mern Deniel –<br/>Web Developer</h1>
          <p className={styles.heroSubtitle}>
            I am a passionate software engineer specializing in building dynamic, high-performance web applications. I turn complex problems into elegant, user-friendly digital solutions.
          </p>
          <Link href="/projects" className="btn btn-primary">
            View Projects
          </Link>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2 className="section-title">Featured Projects</h2>
        <div className="grid grid-cols-3">
          {featuredProjects.map((proj, i) => (
            <ProjectCard key={i} {...proj} />
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2 className="section-title">My Latest Work</h2>
        <div className="grid grid-cols-3">
          {featuredProjects.map((proj, i) => (
            <ProjectCard key={`latest-${i}`} {...proj} />
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={`container ${styles.ctaInner}`}>
          <div className={styles.ctaText}>
            <h2>Have a project in mind?</h2>
            <p>Let's work together to build something amazing!</p>
          </div>
          <Link href="/contact" className="btn btn-outline">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
