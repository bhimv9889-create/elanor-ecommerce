import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  const { key } = useLocation();

  useEffect(() => {
    // Explicit "instant" beats the global smooth-scroll CSS, so page changes
    // jump straight to the top instead of visibly animating past old content.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key]);

  return (
    <>
      <Navbar />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
