import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import courses from "./data/courses";
import Stats from "./components/CoursesStats";
import Counter from "./components/Counter";

function App() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

  const allFilteredCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }

    if (course.price !== 0 && typeFilter === "free") {
      return false;
    }
    // React course is free
    // first conditoin: price is not 0 ( no because it is free so it equals 0 )
    // second condition: typefilter is free ( yes )
    //

    if (course.price === 0 && typeFilter === "paid") {
      return false;
    }

    if (specialOnly && !course.isSpecial) {
      return false;
    }

    return true;
  });

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  // const typeFilterdCourses = filteredCourses.filter((course) => {
  //   if (typeFilter === "free") {
  //     return course.price === 0; // True || False And Function End
  //   }

  //   if (typeFilter === "paid") {
  //     return course.price > 0; // True || False And Function End
  //   }

  //   return true;
  // });

  // const displayedCourses = typeFilterdCourses.filter((course) => {
  //   if (specialOnly) {
  //     return course.isSpecial;
  //   }

  //   return true;
  // });

  return (
    <>
      <Header />
      <main>
        <Stats courses={allFilteredCourses} />

        <div className="courses-search">
          <label className="courses-search-label" htmlFor="search">
            Search Courses
          </label>

          <div className="courses-search-controls">
            <input
              className="courses-search-input"
              type="text"
              id="search"
              placeholder="Enter Course Title"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              className="courses-search-select"
              aria-label="Filter Courses By Price"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="all">All Courses</option>
              <option value="free">Free Courses</option>
              <option value="paid">Paid Courses</option>
            </select>

            <label className="courses-special-filter">
              <input
                type="checkbox"
                checked={specialOnly}
                onChange={(event) => setSpecialOnly(event.target.checked)}
              />
              Special Courses Only
            </label>
          </div>
        </div>

        <div className="courses" id="courses">
          {allFilteredCourses.map((course) => {
            return <CourseCard key={course.id} {...course} />;
          })}
        </div>
        <Counter />
      </main>
      <Footer />
    </>
  );
}

export default App;
