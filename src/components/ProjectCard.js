import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectCard.module.css";
import { ArrowRight } from "lucide-react";

export default function ProjectCard({ title, description, imageSrc, link }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image 
          src={imageSrc} 
          alt={title} 
          fill 
          className={styles.image} 
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <Link href={link} className={`btn btn-outline ${styles.button}`}>
          View Project <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
