import { useParams } from "react-router";
import courses from "../data/courses";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find((course) => course.id === Number(id));

  const { title, description } = course;

  return (
    <div className="course-details">
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

export default CourseDetails;
