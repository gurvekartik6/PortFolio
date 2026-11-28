import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import About from "./components/About";
import CurrentlyBuilding from "./components/CurrentlyBuilding";
import Projects from "./components/Projects";
import TechSkills from "./components/TechSkills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Hackathons from "./components/Hackathons";
import GithubSection from "./components/GithubSection";
import CodingLab from "./components/CodingLab";
import Arcade from "./components/Arcade";
import FunFacts from "./components/FunFacts";
import Books from "./components/Books";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import NotFound from "./components/NotFound";
import ProjectDetail from "./components/ProjectDetail";
import Admin from "./components/Admin";
import { PortfolioContentProvider } from "./context/PortfolioContentContext";

function Home() {
  return <>
    <Navbar />
    <main className="site-main">
      <About />
      <CurrentlyBuilding />
      <Projects />
      <div id="about-more" className="about-journey-wrap">
        <Experience />
        <Education />
      </div>
      <TechSkills />
      <div id="achievements" className="achievements-wrap">
        <Certifications />
        <Hackathons />
      </div>
      <GithubSection />
      <section className="beyond-code">
        <CodingLab />
        <Arcade />
        <FunFacts />
        <Books />
      </section>
      <Contact />
    </main>
    <Footer />
  </>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider><PortfolioContentProvider><BrowserRouter><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects/:id" element={<ProjectDetail />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter></PortfolioContentProvider></ThemeProvider></ErrorBoundary>;
}
