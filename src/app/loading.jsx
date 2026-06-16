"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loading({ ready = false }) {
  const loaderRef = useRef(null);
  const curtainRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);
  const statusRef = useRef(null);
  const wordRef = useRef(null);

  const progressRef = useRef({ value: 0 });
  const exitStartedRef = useRef(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const statuses = [
      "Connecting...",
      "Loading assets...",
      "Preparing drops...",
      "Streaming style...",
      "Almost ready...",
      "Done.",
    ];

    const loader = loaderRef.current;
    const curtain = curtainRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    const status = statusRef.current;
    const loaderWord = wordRef.current;

    if (!loader || !curtain || !counter || !bar || !status || !loaderWord) return;

    const updateUI = () => {
      const v = Math.floor(progressRef.current.value);
      counter.textContent = String(v);
      bar.style.transform = `scaleX(${v / 100})`;
      const idx = Math.min(Math.floor(v / 20), statuses.length - 1);
      status.textContent = statuses[idx];
    };

    gsap.set(loaderWord, { y: "110%" });
    gsap.set(bar, { scaleX: 0 });
    updateUI();

    const introTl = gsap.timeline();
    introTl.to(loaderWord, {
      y: "0%",
      duration: 1,
      ease: "power4.out",
      delay: 0.15,
    });

    const progressTween = gsap.to(progressRef.current, {
      value: 92,
      duration: 10,
      ease: "power1.out",
      onUpdate: updateUI,
    });

    return () => {
      introTl.kill();
      progressTween.kill();
    };
  }, []);

  useEffect(() => {
    if (!ready || exitStartedRef.current || hidden) return;

    console.log("READY PROP =", ready);
    console.log("EXIT STARTED =", exitStartedRef.current);
    console.log("HIDDEN =", hidden);
  
    console.log("START EXIT");

    exitStartedRef.current = true;

    const loader = loaderRef.current;
    const curtain = curtainRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    const status = statusRef.current;
    const loaderWord = wordRef.current;

    if (!loader || !curtain || !counter || !bar || !status || !loaderWord) return;

    const updateUI = () => {
      const v = Math.floor(progressRef.current.value);
      counter.textContent = String(v);
      bar.style.transform = `scaleX(${v / 100})`;
      const idx = Math.min(Math.floor(v / 20), 5);
      status.textContent = [
        "Connecting...",
        "Loading assets...",
        "Preparing drops...",
        "Streaming style...",
        "Almost ready...",
        "Done.",
      ][idx];
    };

    progressRef.current.value = Math.max(progressRef.current.value, 92);

    const finishProgress = gsap.to(progressRef.current, {
      value: 100,
      duration: 0.45,
      ease: "power2.out",
      onUpdate: updateUI,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
      },
    });

    tl.to([counter, status, loader.querySelector(".loader-top")], {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power3.in",
      stagger: 0.04,
    })
      .to(
        loaderWord,
        {
          y: "-110%",
          duration: 0.8,
          ease: "power4.inOut",
        },
        "-=0.2"
      )
      .to(
        curtain,
        {
          y: "0%",
          duration: 0.8,
          ease: "power4.inOut",
        },
        "-=0.6"
      )
      .to(loader, {
        opacity: 0,
        duration: 0.1,
      })
      .to(
        curtain,
        {
          y: "-100%",
          duration: 1.1,
          ease: "power4.inOut",
        },
        "+=0.1"
      );

    return () => {
      finishProgress.kill();
      tl.kill();
    };
  }, [ready, hidden]);

  if (hidden) return null;

  return (
    <>
      <div className="loader" ref={loaderRef}>
        <div className="loader-top">
          <div className="brand">MUGDI® / {new Date().getFullYear()}</div>
          <div>
            Streetwear
            <br />
            Streaming Co.
          </div>
        </div>

        <div className="loader-center">
          <div className="loader-word-wrap">
            <span className="loader-word" ref={wordRef}>
              Loading
            </span>
          </div>
        </div>

        <div className="loader-bottom">
          <div className="loader-meta">
            <div>
              <span className="loader-dot" />
              Initializing assets
            </div>
            <div ref={statusRef}>Connecting...</div>
          </div>

          <div className="loader-progress">
            <div className="loader-progress-bar" ref={barRef} />
          </div>

          <div className="loader-counter">
            <span ref={counterRef}>0</span>
            <span className="percent">%</span>
          </div>
        </div>
      </div>

      <div className="loader-curtain" ref={curtainRef} />
    </>
  );
}