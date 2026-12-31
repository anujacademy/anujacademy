/**
 * Pure JavaScript filtering and search logic for the Course Catalog.
 */

export function filterCourses(courses, activeCategory = "all", searchQuery = "") {
  const query = searchQuery.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesCategory =
      activeCategory === "all" || course.category === activeCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    const searchableText = [
      course.title,
      course.subtitle,
      course.badge,
      course.boards,
      ...course.subjects,
      ...course.highlights,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}
