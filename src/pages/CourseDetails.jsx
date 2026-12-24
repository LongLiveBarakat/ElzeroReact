import { Link, useParams } from "react-router";
import courses from "../data/courses";
import "./course-details.css";

function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((course) => course.id === Number(id));
  if (!course) {
    return (
      <div className="course-details-empty">
        <h1>Course Not Found</h1>
        <p>The Course You Are Looking For Is Not Found</p>
        <Link to="/courses">Back To Courses</Link>
      </div>
    );
  }
  const courseIndex = courses.findIndex((course) => course.id === Number(id));

  const prevCourse = courses[courseIndex - 1];
  const nextCourse = courses[courseIndex + 1];

  const {
    title,
    description,
    lessons,
    price,
    level,
    requirements,
    challenges,
    isSpecial,
  } = course;

  return (
    <article className="course-details">
      <div className="course-details-header">
        <div className="course-details-badges">
          <span className="course-details-level" data-level={level}>
            {level}
          </span>
          {isSpecial && (
            <span className="course-details-special">Special Course</span>
          )}
        </div>

        <h1>{title}</h1>
        <p className="course-details-description">{description}</p>
      </div>

      <div className="course-details-body">
        <div className="course-details-stats">
          <div className="course-details-stat">
            <span>Lessons</span>
            <strong>{lessons === undefined ? "Not Available" : lessons}</strong>
          </div>

          <div className="course-details-stat">
            <span>Price</span>
            <strong>{price === 0 ? "Free" : `${price} EGP`}</strong>
          </div>

          <div className="course-details-stat">
            <span>Challenges</span>
            <strong>
              {challenges === "Yes" ? "Included" : "Not Included"}
            </strong>
          </div>
        </div>

        <section className="course-details-requirements">
          <h2>Before You Start</h2>
          <p>{requirements}</p>
        </section>
      </div>

      <nav className="course-details-nav" aria-label="Course navigation">
        {prevCourse ? (
          <Link
            to={`/courses/${prevCourse.id}`}
            className="course-details-nav-item course-details-nav-prev"
          >
            Previous Course: {prevCourse.title}
          </Link>
        ) : (
          <span className="course-details-nav-item course-details-nav-prev course-details-nav-disabled">
            No Previous Courses
          </span>
        )}
        {nextCourse ? (
          <Link
            to={`/courses/${nextCourse.id}`}
            className="course-details-nav-item course-details-nav-next"
          >
            Next Course: {nextCourse.title}
          </Link>
        ) : (
          <span className="course-details-nav-item course-details-nav-next course-details-nav-disabled">
            No Next Courses
          </span>
        )}
      </nav>
    </article>
  );
}

export default CourseDetails;
