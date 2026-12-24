import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MasterLayout;
