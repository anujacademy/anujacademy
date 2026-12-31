import Link from "next/link";
import styles from "./PageHeader.module.css";

export default function PageHeader({ eyebrow, title, description, currentPage }) {
  return (
    <section className={styles.pageHeader}>
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/" className={styles.breadcrumbLink}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className={styles.breadcrumbCurrent}>{currentPage}</span>
        </nav>

        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
    </section>
  );
}
