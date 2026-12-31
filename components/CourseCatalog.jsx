"use client";

import { useState } from "react";
import Link from "next/link";
import { COURSE_CATEGORIES, COURSES, SITE_CONFIG } from "@/js/siteData";
import { filterCourses } from "@/js/courseFilterLogic";
import styles from "./CourseCatalog.module.css";

export default function CourseCatalog({ showSearch = true, limit = null }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = filterCourses(COURSES, activeCategory, searchQuery);
  const displayedCourses = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="section" id="courses-catalog">
      <div className="container">
        <div className={styles.headerRow}>
          <div className="sectionHeader" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Academic &amp; Competitive Programs</span>
            <h2>Structured Batches for Every Career Milestone</h2>
            <p>
              From Class 9th &amp; 10th foundation to 10+2 Board specialization
              and General Competitive Examinations.
            </p>
          </div>
          {limit && (
            <Link href="/courses/" className="btnOutline">
              View All Programs →
            </Link>
          )}
        </div>

        <div className={styles.controlsBar}>
          <div className={styles.tabs} role="tablist" aria-label="Course Categories">
            {COURSE_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`course-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`${styles.tabButton} ${
                    isSelected ? styles.tabActive : ""
                  }`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {showSearch && (
            <div className={styles.searchWrap}>
              <label htmlFor="course-search-input" className="srOnly">
                Search courses or subjects
              </label>
              <input
                id="course-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subject, class, or exam (e.g., Physics, SSC)..."
                className={styles.searchInput}
              />
            </div>
          )}
        </div>

        {displayedCourses.length === 0 ? (
          <div className={styles.emptyState}>
            <p>
              No matching batches found for &ldquo;{searchQuery}&rdquo;. Reset the
              filter or call{" "}
              <a href={SITE_CONFIG.phoneHref} className={styles.resetInline}>
                {SITE_CONFIG.phone}
              </a>{" "}
              for custom batch guidance.
            </p>
            <button
              id="reset-course-filter-btn"
              type="button"
              className="btnSecondary"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
            >
              Show All Courses
            </button>
          </div>
        ) : (
          <div className={styles.courseGrid}>
            {displayedCourses.map((course) => (
              <article key={course.id} className={styles.courseCard}>
                <div className={styles.cardTop}>
                  <span className={styles.badge}>{course.badge}</span>
                  <span className={styles.boards}>{course.boards}</span>
                </div>

                <h3 className={styles.courseTitle}>{course.title}</h3>
                <p className={styles.courseSubtitle}>{course.subtitle}</p>

                <div className={styles.subjectWrap}>
                  {course.subjects.map((subj) => (
                    <span key={subj} className={styles.subjectChip}>
                      {subj}
                    </span>
                  ))}
                </div>

                <ul className={styles.highlightsList}>
                  {course.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className={styles.cardMeta}>
                  <div>
                    <span className={styles.metaLabel}>Batch Timings</span>
                    <span className={styles.metaValue}>{course.batchTiming}</span>
                  </div>
                  <div>
                    <span className={styles.metaLabel}>Duration</span>
                    <span className={styles.metaValue}>{course.duration}</span>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  <Link
                    id={`enquire-${course.id}`}
                    href="/admissions/"
                    className="btnPrimary"
                  >
                    Book Demo Class
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="btnOutline"
                  >
                    Call {SITE_CONFIG.phone}
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
