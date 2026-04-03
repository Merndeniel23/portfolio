import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function About() {
  return (
    <div className="container" style={{ paddingTop: '64px' }}>
      <h1 className="section-title">About Me</h1>
      
      <div className={styles.aboutLayout}>
        <div className={styles.textContent}>
          <p style={{ marginBottom: '16px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            Hello! I am a dedicated frontend and full-stack developer with a keen eye for design. Over the past few years, I've transformed complex business logic into beautiful, intuitive interfaces.
          </p>
          <p style={{ marginBottom: '32px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            My approach focuses on writing clean, maintainable code while delivering the highest level of user experience. Whether it's a sleek e-commerce platform or an intensive data engine, I love bringing ideas to life on the web.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Send Message
          </Link>
        </div>
        <div className={styles.imageContent}>
          <Image src="/images/profile.png" alt="Mern Deniel Profile Picture" width={500} height={500} style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </div>
      </div>

      <div className={styles.myStory}>
        <h2 className="section-title">My Story</h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          My journey into software development wasn't entirely straightforward. It started with a sheer curiosity about how websites were constructed. I quickly found myself diving deep into modern JavaScript frameworks such as React and Next.js, and mastering backend architectures to create end-to-end applications from scratch. What inspires me most is the intersection of design and functionality—creating software that not only functions flawlessly but is genuinely a joy to use. I am continuously learning new technologies and keeping up with industry standards to deliver cutting-edge websites for clients around the globe.
        </p>
      </div>
    </div>
  );
}
