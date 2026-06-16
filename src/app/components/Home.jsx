"use client"
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const rightSlideRef1 = useRef();
    const leftSlideRef1 = useRef();
    const rightSlideRef2 = useRef();
    const leftSlideRef2 = useRef();
    const backLayerTarget = useRef();
    const h11 = useRef();
    const h12 = useRef();
    const h13 = useRef();
    const h14 = useRef();

    useEffect(() => {
        const ctx = gsap.context(() => {
          const rows = [rightSlideRef1, leftSlideRef1, rightSlideRef2, leftSlideRef2];

          const tl = gsap.timeline();

          tl.fromTo(
            rows.map((r) => r.current),
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.12 }
          );
     
          tl.fromTo(rightSlideRef1.current, { x: 0 }, { x: -1000, duration: 8,  ease: "none", repeat: -1 }, "<");
          tl.fromTo(leftSlideRef1.current,  { x: 0 }, { x: -1000, duration: 5,  ease: "none", repeat: -1 }, "<");
          tl.fromTo(rightSlideRef2.current, { x: 0 }, { x: -1000, duration: 10, ease: "none", repeat: -1 }, "<");
          tl.fromTo(leftSlideRef2.current,  { x: 0 }, { x: -1000, duration: 5,  ease: "none", repeat: -1 }, "<");
        });

        gsap.to(backLayerTarget.current,{
            scrollTrigger: {
                start: "top top",
                end: "bottom bottom",
                target: backLayerTarget.current,
                scrub: true,
            },
            y: 1000,
            ease: "none",
            filter: "blur(15px)",
            transform: "scale(1.2)"
        }
        );

            gsap.fromTo(
                h11.current,
              { y: "100%", opacity: 0 },
              {
                y: "0%",
                opacity: 1,
                duration: 0.9,
                delay: 0.2,
                ease: "power4.out",
                stagger: 0.12,
              }
            );
            gsap.fromTo(
                h12.current,
              { y: "100%", opacity: 0 },
              {
                y: "0%",
                opacity: 1,
                duration: 0.9,
                delay: 0.1,
                ease: "power4.out",
                stagger: 0.12,
              }
            );
            gsap.fromTo(
                h13.current,
              { y: "100%", opacity: 0 },
              {
                y: "0%",
                opacity: 1,
                duration: 0.9,
                delay: 0.2,
                ease: "power4.out",
                stagger: 0.12,
              }
            );
            gsap.fromTo(
                h14.current,
              { y: "100%", opacity: 0 },
              {
                y: "0%",
                opacity: 1,
                delay: 0.1,
                duration: 0.9,
                ease: "power4.out",
                stagger: 0.12,
              }
            );
     
        return () => ctx.revert();

      }, []);

    return (
        <>
            <div className="layer" ref={backLayerTarget}>
                <div className="slide-row"><h1 ref={rightSlideRef1}>STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING</h1></div>
                <div className="slide-row"><h1 ref={leftSlideRef1}>STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING</h1></div>
                <div className="slide-row"><h1 ref={rightSlideRef2}>STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING</h1></div>
                <div className="slide-row"><h1 ref={leftSlideRef2}>STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING ● STREETWEAR STREAMING</h1></div>
            </div>
            <div className="decoration">
                <h1>streetwear streaming</h1>
                <h1>by mugdi</h1>
                <p>
                    Dive into the world of streetwear, where urban culture meets creativity and boldness. Iconic sneakers, exclusive collaborations, and unique pieces define this constantly evolving movement. Here, every pair tells a story, and every collection makes a statement. Streetwear goes beyond fashion—it's a way of life, a passion shared by a generation for whom sneakers are much more than shoes—they are true works of art, blending innovation, heritage, and originality.
                </p>
           
           
                <h1>sneakers website</h1>
            </div>
        <header>
        <div className="typo">
                <div className="title">
                    <div className="word-wrapper"><h1 ref={h11}>STREETWEAR</h1></div>
                    <div className="word-wrapper"><h1 ref={h12}>STREAMING</h1></div>
                </div>
                <div className="title1">
                    <div className="word-wrapper"><h1 ref={h13}>STREETWEAR</h1></div>
                    <div className="word-wrapper"><h1 ref={h14}>STREAMING</h1></div>
                </div>
           
            </div>

            <div className="cta">
                
                    <a href="#" className="cta-item">PROJECTS</a>
                    <a href="#" className="cta-item">BOUTIQUE</a>
            </div>
        </header>
        </>
    )
};