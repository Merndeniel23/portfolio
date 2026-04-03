import Link from "next/link";
import { Check } from "lucide-react";
import styles from "./PricingCard.module.css";

export default function PricingCard({ title, price, features, isFeatured }) {
  return (
    <div className={`${styles.card} ${isFeatured ? styles.featured : ""}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.price}>
          <span className={styles.currency}>$</span>
          {price}
          <span className={styles.period}>/m</span>
        </div>
      </div>
      <ul className={styles.features}>
        {features.map((feature, idx) => (
          <li key={idx} className={styles.featureItem}>
            <Check size={18} className={styles.icon} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link href="/contact" className={`btn ${isFeatured ? 'btn-primary' : 'btn-outline'} ${styles.button}`}>
        View Project
      </Link>
    </div>
  );
}
