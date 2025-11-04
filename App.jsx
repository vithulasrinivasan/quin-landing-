import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

function App() {
  const lightBeamRef = useRef(null);
  const wave1Ref = useRef(null);
  const wave2Ref = useRef(null);
  const wave3Ref = useRef(null);
  const heroContentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // === INITIAL ANIMATIONS ===
      tl.fromTo(
        lightBeamRef.current,
        { opacity: 0, scaleY: 0.6 },
        { opacity: 1, scaleY: 1, duration: 1.3, ease: "power2.out" }
      )
        .fromTo(
          [wave3Ref.current, wave2Ref.current, wave1Ref.current],
          { opacity: 0, scaleY: 0.5, y: 120 },
          { opacity: 1, scaleY: 1, y: 0, duration: 1.5, stagger: 0.15 },
          "-=1"
        )
        .fromTo(
          heroContentRef.current.children,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
          "-=1.2"
        );

      // === CONTINUOUS ANIMATIONS ===
      // Light beam subtle pulse
      gsap.to(lightBeamRef.current, {
        opacity: 0.8,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Gentle floating parallax effect for waves
      gsap.to([wave1Ref.current, wave2Ref.current, wave3Ref.current], {
        y: "+=10",
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
      });

      // === SCROLL EFFECTS ===
      ScrollTrigger.create({
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        onUpdate: (self) => {
          const progress = self.progress;

          gsap.set([wave1Ref.current, wave2Ref.current, wave3Ref.current], {
            scaleX: 1 + progress * 0.4,
            scaleY: 1 + progress * 0.5,
            y: progress * 40,
            opacity: 1 - progress * 0.8,
          });

          gsap.set(lightBeamRef.current, {
            scaleX: 1 + progress * 0.7,
            opacity: 1 - progress * 0.8,
          });

          gsap.set(heroContentRef.current, {
            y: -progress * 120,
            opacity: 1 - progress * 1.2,
          });
        },
      });

      // === RESPONSIVE SETTINGS ===
      const mm = gsap.matchMedia();
      mm.add("(max-width: 768px)", () => {
        gsap.set(lightBeamRef.current, { width: 240, filter: "blur(45px)" });
      });
      mm.add("(max-width: 480px)", () => {
        gsap.set(lightBeamRef.current, { width: 200, filter: "blur(40px)" });
      });

      return () => mm.revert();
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="landing">
      {/* === NAVBAR === */}
      <nav className="navbar">
        <h1 className="logo">QUIN</h1>
        <ul>
          <li>About Quin</li>
          <li>Solutions</li>
          <li>Why Choose Quin</li>
          <li>FAQ</li>
          <li>Blog</li>
        </ul>
        <div className="nav-actions">
          <button className="join-btn">Join Now</button>
        </div>
      </nav>

      {/* === HERO SECTION === */}
      <section className="hero">
        <div className="hero-bg">
          {/* Light Beam */}
          <div className="light-beam" ref={lightBeamRef}></div>

          {/* Glowing Waves */}
          <div className="wave-container">
            <div className="wave wave1" ref={wave1Ref}></div>
            <div className="wave wave2" ref={wave2Ref}></div>
            <div className="wave wave3" ref={wave3Ref}></div>
          </div>
        </div>

        {/* Hero Text */}
        <div className="hero-content" ref={heroContentRef}>
          <p className="welcome">Welcome to Quin</p>
          <h1>
            Blockchain Built <br /> for Utility
          </h1>
          <p>
            Blockchain infrastructure designed for reliability, efficiency, and
            real-world impact.
          </p>
          <button className="cta">Get Started</button>
        </div>
      </section>

      {/* === SCROLL SECTION === */}
      <section
        style={{
          minHeight: "100vh",
          background: "#0a0018",
          padding: "4rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
            Next Section
          </h2>
          <p style={{ fontSize: "1.2rem", opacity: 0.7 }}>
            Scroll to see the waves unwrap
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
