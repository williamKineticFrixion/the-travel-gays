import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Link,
  useLocation,
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import PlanTrip from "./pages/PlanTrip";
import Trips from "./pages/Trips";
import Blog from "./pages/Blog";
import Post from "./pages/Post";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Layout() {
  return (
    <div className="tg">
      <div className="ribbon" />
      <ScrollManager />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <main className="pg-hero" style={{ minHeight: "50vh" }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1>This route doesn't exist (yet).</h1>
        <p>Looks like a layover that got cancelled. Let's get you back on track.</p>
        <p style={{ marginTop: 24 }}>
          <Link className="btn btn-primary" to="/">Back home</Link>
        </p>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/plan" element={<PlanTrip />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/tips" element={<Blog />} />
          <Route path="/tips/:slug" element={<Post />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
