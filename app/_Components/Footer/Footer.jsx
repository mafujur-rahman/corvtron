"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const logoRef = useRef(null);
  const floatContainerRef = useRef(null);

  useEffect(() => {
    const logo = logoRef.current;
    const floatContainer = floatContainerRef.current;
    if (!logo || !floatContainer) return;

    logo.style.willChange = "transform";

    // upward motion
    const tween = gsap.to(logo, {
      y: -60,
      ease: "power1.out",
      scrollTrigger: {
        trigger: floatContainer,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5,
        invalidateOnRefresh: true,
      },
    });

    ScrollTrigger.refresh();
    return () => {
      tween.kill();
      ScrollTrigger.kill();
    };
  }, []);

  return (
    <footer className="relative section__top text-white mt-28 md:mt-50 lg:mt-50 xl:mt-80 overflow-visible">
      {/* Floating logo container */}
      <div
        ref={floatContainerRef}
        className="absolute bottom-full left-0 w-full h-[20vh] md:h-[30vh] lg:h-[40vh] -mb-[35vh] md:-mb-[45vh] lg:-mb-[50vh] overflow-visible reflection-effect"
        style={{ "--image-url": 'url(/footer-logo.png)' }}
      >
        <div className="relative z-0 w-full h-full flex justify-center items-end">
          {/* Logo */}
          <img
            ref={logoRef}
            src="/footer-logo.png"
            alt="Logo"
            className="absolute top-[-20%] h-auto object-contain z-10
             w-[25vw] scale-[2.2]        /* Default (mobile): bigger */
             md:w-[20vw] md:scale-[2.2] /* Medium screens */
             lg:w-[12vw] lg:scale-[2.0] /* Large & above (same as before) */"
          />


          {/* Backdrop divider */}
          <div className="absolute left-0 w-full h-full backdrop-blur-md z-10 border-t-[1px] border-white/10"></div>
        </div>
      </div>

      {/* === Footer Content === */}
      <div className="r__footer__conatainer relative z-20 ">
        <div>
          <div className=" mb-[10vh]">
            <Image
              src="/Logo.png"
              height={1000}
              width={1000}
              className="h-auto w-[10vw] object-fill"
              alt="logo"
            />
          </div>
          <p className="heading__five mb-2">We participate in SMV:PRO</p>
          <p className="base__text mb-4">
            As part of our involvement in SMV:PRO, we have the opportunity to
            apply for subsidies for private advisory services aimed at
            strengthening our company's strategy, management, and organizational
            development, among other areas. Throughout the process, we will
            receive assistance from an impartial business developer affiliated
            with our regional Business House.
          </p>
          <address className="not-italic base__text mb-4 mt-[10vh] ">
            A. C. Meyers Vænge
            <br />
            2450, Copenhagen
            <br />
            CVR: DK40074139
            <br />
            <a href="mailto:info@riact.eu" className="text-white underline">
              info@riact.eu
            </a>
          </address>
          <button className="r__position__text">🔴 No open positions</button>
        </div>

        <div>
          <div className="">
            <div>
              <p className="heading__four ">
                Universal operating system for industrial robots.
              </p>
            </div>
            <div>
              <img
                src="https://cdn.prod.website-files.com/64eda916ec10005d85a2aa19/65f44430497c516db17858a4_EN_Co-fundedbytheEU_RGB_WHITE-p-800.png"
                alt="EU Flag"
                className="md:h-20 lg:h-24 my-[5vh] object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="heading__five mb-5">Overview</h4>
              <ul className="space-y-1 base__text">
                <li><a href="#" className="r__footer__list__hover">Applications</a></li>
                <li><a href="#" className="r__footer__list__hover">Cases</a></li>
                <li><a href="#" className="r__footer__list__hover">How it works</a></li>
                <li><a href="#" className="r__footer__list__hover">Ecosystem</a></li>
                <li><a href="#" className="r__footer__list__hover">Products</a></li>
              </ul>
            </div>
            <div>
              <h4 className="heading__five mb-5">Social</h4>
              <ul className="space-y-1 base__text ">
                <li><a href="#" className="r__footer__list__hover">LinkedIn</a></li>
                <li><a href="#" className="r__footer__list__hover">YouTube</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 flex justify-between items-center text-sm mb-[5vh] mt-[1.5vh] ">
        <div>&copy; RiACT 2024</div>
        <p>Jobs</p>
      </div>
    </footer>
  );
}
