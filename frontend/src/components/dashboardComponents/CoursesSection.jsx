import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { COURSES } from '../../data/dashboard/Dashborad';

const CATEGORIES = [
  'All',
  'Vedic Sciences',
  'Divination & Reading',
  'Energy & Healing',
];

export function CoursesSection({
  onSelectCourse,
  onViewAll,
  showFilters = false,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory =
      selectedCategory === 'All' || course.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.modules.some((m) => m.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-surface-container-low dark:bg-inverse-surface/40"
      id="courses"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <span className="text-label-sm uppercase tracking-widest text-primary dark:text-accent-gold block">
              Courses
            </span>
            <h2 className="text-headline-lg text-on-surface dark:text-inverse-on-surface">
              Our Top Rated{' '}
              <span className="italic text-primary dark:text-accent-gold">
                Courses
              </span>
            </h2>
            <p className="text-body-md text-on-surface-variant dark:text-inverse-on-surface/80 max-w-2xl">
              Learn from India’s most trusted occult science faculty — live,
              interactive, and certified.
            </p>
          </div>

          {onViewAll && !showFilters && (
            <button
              type="button"
              onClick={onViewAll}
              className="px-5 py-2.5 rounded-lg bg-surface-container-lowest dark:bg-inverse-surface text-primary dark:text-accent-gold text-label-lg border border-outline-variant/30 dark:border-accent-gold/20 shadow-sm hover:shadow-md transition-all self-start md:self-auto whitespace-nowrap shrink-0"
            >
              View All Courses
            </button>
          )}
        </div>

        {showFilters && (
          <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === category
                      ? 'bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian shadow-sm'
                      : 'text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-on-surface dark:hover:text-inverse-on-surface'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-on-surface-variant dark:text-inverse-on-surface/60 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search syllabus or course..."
                aria-label="Search courses"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30 dark:border-accent-gold/15 text-body-sm text-on-surface dark:text-inverse-on-surface placeholder:text-on-surface-variant/60 outline-none focus:border-primary dark:focus:border-accent-gold"
              />
            </div>
          </div>
        )}

        {filteredCourses.length === 0 ? (
          <div className="p-10 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface text-center space-y-3 border border-outline-variant/25 dark:border-accent-gold/15">
            <p className="text-body-lg text-on-surface dark:text-inverse-on-surface">
              No courses matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-primary dark:bg-accent-gold text-on-primary dark:text-surface-obsidian text-label-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="p-6 rounded-2xl bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/25 dark:border-accent-gold/15 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="w-10 h-10 rounded-xl bg-primary/10 dark:bg-accent-gold/15 text-primary dark:text-accent-gold flex items-center justify-center text-xl font-semibold"
                      aria-hidden="true"
                    >
                      {course.glyph}
                    </span>
                    <span className="text-label-sm text-on-surface-variant dark:text-inverse-on-surface/65 tabular-nums">
                      {course.number}
                    </span>
                  </div>
                  <h3 className="text-headline-sm text-on-surface dark:text-inverse-on-surface mb-2">
                    {course.title}
                  </h3>
                  <p className="text-body-sm text-on-surface-variant dark:text-inverse-on-surface/80 mb-5 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-outline-variant/20 dark:border-accent-gold/10">
                  <div className="flex items-center gap-2 text-label-sm text-on-surface-variant dark:text-inverse-on-surface/75">
                    <span className="text-primary dark:text-accent-gold">
                      Live Classes
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Certified</span>
                    {showFilters && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{course.fee}</span>
                      </>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="inline-flex items-center gap-1.5 text-label-lg text-primary dark:text-accent-gold hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <span>Get Course Details</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
