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
          <span className="course-details-level">{level}</span>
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
    </article>
  );
}

export default CourseDetails;
