import { useState } from "react";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";
import Stats from "../components/CoursesStats";
import Counter from "../components/Counter";
import CoursesFilter from "../components/CoursesFilter";
import "./courses.css";

function Courses() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;

    if (typeFilter === "free" && course.price !== 0) return false;

    if (typeFilter === "paid" && course.price === 0) return false;

    if (specialOnly && !course.isSpecial) return false;

    return true;
  });

  return (
    <>
      <Stats courses={allFilteredCourses} />
      <CoursesFilter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        specialOnly={specialOnly}
        setSpecialOnly={setSpecialOnly}
      />
      <div className="courses" id="courses">
        {allFilteredCourses.map((course) => {
          return <CourseCard key={course.id} {...course} />;
        })}
      </div>
      <Counter />
    </>
  );
}
export default Courses;
