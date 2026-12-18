import { useState, useEffect, useRef, Component, type ReactNode } from "react";
import HeaderIntro from "./components/HeaderIntro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { useScrollReveal } from "./hooks/useScrollReveal";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class PortfolioErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "80px 32px", color: "#e0f2fe", textAlign: "center" }}>
          <h2>Something went wrong rendering the portfolio.</h2>
          <p style={{ color: "#94a3b8", marginTop: "12px" }}>{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [enteredPortfolio, setEnteredPortfolio] = useState(false);
  const swapTimerRef = useRef<number | null>(null);

  useScrollReveal(enteredPortfolio);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    };
  }, []);

  const handleExplore = () => {
    if (swapTimerRef.current) return;
    swapTimerRef.current = window.setTimeout(() => {
      setEnteredPortfolio(true);
      window.scrollTo({ top: 0, behavior: "auto" });
      swapTimerRef.current = null;
    }, 380);
  };

  return (
    <PortfolioErrorBoundary>
      {!enteredPortfolio ? (
        <HeaderIntro onExplore={handleExplore} />
      ) : (
        <div className="portfolio-shell-enter">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
          <footer className="footer">
            <p>&copy; {new Date().getFullYear()} Gowtham — Digital Marketing Specialist.</p>
          </footer>
        </div>
      )}
    </PortfolioErrorBoundary>
  );
}

export default App;
