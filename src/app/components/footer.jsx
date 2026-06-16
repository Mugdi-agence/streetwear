"use client"
import YouTubeIcon from '@mui/icons-material/YouTube';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Footer() {
    const watermarkRef = useRef();
    useEffect(() => {
        gsap.fromTo(
            watermarkRef.current,
            {
                y: 100
            },
            {
                y: 0,
                scrollTrigger: {
                    trigger: watermarkRef.current,
                    start: "middle bottom",
                    end: "bottom bottom",
                    scrub: true
                }
            }
        );
   
    });
    return (
      <footer>
  
        <div className="footer-main">
            <div className="left">
                <h1 className="logo">STREETWEAR</h1>
                <p className="desc">Discover urban essence: style, comfort, and boldness. Reinvent your streetwear every day.</p>
            </div>
            <div className="right">
                <h3>Follow us on all platforms</h3>
                <div className="social">
                    <button><YouTubeIcon/></button>
                    <button><MusicNoteIcon/></button>
                </div>
            </div>
        </div>
        <div className="copyright">
                <span>&copy; {new Date().getFullYear()} STREETWEAR. All rights reserved.</span>
           
                <span>Mugdi Production</span>
            </div>
            <h1 className="watermark" ref={watermarkRef}>MUGDI</h1>
      </footer>
    );
  }