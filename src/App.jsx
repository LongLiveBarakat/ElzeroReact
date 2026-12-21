import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";
import NamePreview from "./components/NamePreview";

function App() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filteredCourses = courses.filter(
    (course) => course.title.toLowerCase().includes(search.toLowerCase()) // css Include ht ? No
  );

  const typeFilteredCourses = filteredCourses.filter((course) => {
    if (typeFilter === "free") {
      return course.price === 0;
    }
    if (typeFilter === "paid") {
      return course.price > 0;
    }
    if (typeFilter === "all") {
      return true;
    }
    if (typeFilter === "special") {
      return course.isSpecial === true;
    }
  });

  return (
    <>
      <Header />
      <main>
        <Stats courses={typeFilteredCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <input
            className="courses-search-input"
            type="text"
            id="search"
            placeholder="Enter Course Title"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)} // when the user selects a filter option, update the state with the selected value
        >
          <option value="all">All Courses</option>
          <option value="special">Special Courses</option>
          <option value="free">Free Courses</option>
          <option value="paid">Paid Courses</option>
        </select>

        <div className="courses" id="courses">
          {typeFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
        <NamePreview />
      </main>
      <Footer />
    </>
  );
}

export default App;
