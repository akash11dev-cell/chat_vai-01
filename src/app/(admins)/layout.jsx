import Navber from "@/Layouts/AdminsDashboards/Components/Navber/Navber";
import Footer from "@/Layouts/Components/Footer/Footer";
import React from "react";

const layout = ({ children }) => {
  return (
    <div>
      <nav>
        <Navber />
      </nav>

      <main>{children}</main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default layout;
