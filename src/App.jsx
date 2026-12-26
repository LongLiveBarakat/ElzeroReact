// Import Layout
import MasterLayout from "./components/layout/MasterLayout";

// Import Pages
import { Routes, Route } from "react-router";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Register from "./pages/Register";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import EmptyLayout from "./components/layout/EmptyLayout";
import Users from "./pages/Users";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/users" element={<Users />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<EmptyLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
