"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useScrollAnimations() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      // --- Fade in up reveals ---
      const reveals = document.querySelectorAll(".gsap-reveal");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Fade in from left ---
      const revealsLeft = document.querySelectorAll(".gsap-reveal-left");
      revealsLeft.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Scale reveals ---
      const revealsScale = document.querySelectorAll(".gsap-reveal-scale");
      revealsScale.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Stagger children in grids ---
      const grids = document.querySelectorAll(".grid-2, .grid-3, .grid-4");
      grids.forEach((grid) => {
        const children = grid.querySelectorAll(".gsap-reveal");
        if (children.length > 0) {
          gsap.fromTo(
            children,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: grid,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });

      // --- Steps connector animation ---
      const connectors = document.querySelectorAll(".step__connector");
      connectors.forEach((connector) => {
        gsap.fromTo(
          connector,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: connector,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Timeline line draw ---
      const timeline = document.querySelector(".timeline");
      if (timeline) {
        const timelineLine = timeline.querySelector("::before");
        gsap.fromTo(
          timeline,
          { "--timeline-progress": "0%" },
          {
            "--timeline-progress": "100%",
            scrollTrigger: {
              trigger: timeline,
              start: "top 80%",
              end: "bottom 60%",
              scrub: 1,
            },
          }
        );

        // Timeline dots pulse
        const dots = timeline.querySelectorAll(".timeline-dot");
        dots.forEach((dot, i) => {
          gsap.fromTo(
            dot,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              delay: i * 0.15,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: dot,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }

      // --- Architecture nodes ---
      const archNodes = document.querySelectorAll(".arch-node");
      archNodes.forEach((node, i) => {
        gsap.fromTo(
          node,
          { opacity: 0, scale: 0.9, y: 20 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: node,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Arch arrows ---
      const archArrows = document.querySelectorAll(".arch-arrow");
      archArrows.forEach((arrow, i) => {
        gsap.fromTo(
          arrow,
          { opacity: 0, x: -10 },
          {
            opacity: 1,
            x: 0,
            duration: 0.4,
            delay: i * 0.15 + 0.3,
            ease: "power2.out",
            scrollTrigger: {
              trigger: arrow,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Limitation items ---
      const limitItems = document.querySelectorAll(".limitation-item");
      limitItems.forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            delay: i * 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // --- Navbar hide/show on scroll ---
      let lastScroll = 0;
      const navbar = document.getElementById("navbar");
      if (navbar) {
        ScrollTrigger.create({
          start: "top -80",
          onUpdate: (self) => {
            const direction = self.direction;
            if (direction === 1 && window.scrollY > 300) {
              gsap.to(navbar, { y: -100, duration: 0.3, ease: "power2.in" });
            } else {
              gsap.to(navbar, { y: 0, duration: 0.3, ease: "power2.out" });
            }
          },
        });
      }

      // --- Hero initial animation (no scroll trigger) ---
      const heroContent = document.querySelector(".hero__content");
      if (heroContent) {
        const tl = gsap.timeline({ delay: 0.3 });

        const badge = heroContent.querySelector(".hero__badge");
        const title = heroContent.querySelector(".hero__title");
        const subtitle = heroContent.querySelector(".hero__subtitle");
        const ctas = heroContent.querySelector(".hero__ctas");

        // Reset hero reveal class
        heroContent.classList.remove("gsap-reveal");
        heroContent.style.opacity = 1;
        heroContent.style.transform = "none";

        if (badge) {
          tl.fromTo(badge, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" });
        }
        if (title) {
          tl.fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, "-=0.3");
        }
        if (subtitle) {
          tl.fromTo(subtitle, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.4");
        }
        if (ctas) {
          tl.fromTo(ctas, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.3");
        }

        // Hero visual
        const heroVisual = document.querySelector(".hero__visual");
        if (heroVisual) {
          tl.fromTo(
            heroVisual,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
            "-=0.8"
          );
        }
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
}
