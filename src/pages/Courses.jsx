import { useEffect, useState } from "react";
import CourseCard from "../components/Courses/Card";
import courses from "../data/courses";
import Stats from "../components/Courses/Stats";
import CoursesFilter from "../components/Courses/Filter";
import "./courses.css";

function Courses() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [specialOnly, setSpecialOnly] = useState(false);

  useEffect(() => {
    document.title = search === "" ? "Courses" : `search for ${search}`;
  }, [search]);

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
    </>
  );
}
export default Courses;
