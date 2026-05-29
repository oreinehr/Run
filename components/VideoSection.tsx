"use client";

import Image from "next/image";
import { useState } from "react";
import AnimateIn from "./AnimateIn";

export default function VideoSection() {
  const [playVideo, setPlayVideo] = useState(false);
  const videoId = "WYP9AGtLvRg";

  return (
    <section className="px-4 py-6 md:px-12 md:py-8">
      <AnimateIn from="up">
        <div
          className="relative w-full h-[260px] md:h-[650px] overflow-hidden rounded-[20px] md:rounded-[32px] group cursor-pointer"
          onClick={() => setPlayVideo(true)}
        >
          {!playVideo ? (
            <>
              <Image
                src="/banner_video.png"
                alt="Video Thumbnail"
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div
                className="absolute inset-0 z-10 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(to top, rgba(89,102,230,0.9) 0%, rgba(89,102,230,0.35) 50%, transparent 100%)",
                }}
              />

              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <span className="ping-ring absolute w-16 h-16 md:w-24 md:h-24 rounded-full border-2 border-white/50" />
                  <div className="relative flex items-center justify-center w-16 h-16 md:w-24 md:h-24 transition-all duration-300 border rounded-full bg-white/20 backdrop-blur-md border-white/30 group-hover:scale-110 group-hover:bg-white/35">
                    <span className="ml-1 text-xl md:text-3xl text-white">▶</span>
                  </div>
                </div>
              </div>

              <div className="absolute z-20 bottom-5 left-5 md:bottom-24 md:left-20">
                <p
                  className="font-heading font-black uppercase tracking-wide text-white mix-blend-overlay transition-all duration-300 group-hover:tracking-widest"
                  style={{ fontSize: "clamp(1.4rem, 5.5vw, 3.3rem)" }}
                >
                  RUN MEDIA
                </p>
                <p className="text-sm md:text-xl text-white font-body mt-1 transition-opacity duration-300 group-hover:opacity-80">
                  Do your best, be the best.
                </p>
                <div className="hidden md:flex mt-6 items-center gap-4">
                  <div className="w-12 h-[1px] bg-white/70" />
                  <p className="text-sm uppercase tracking-[0.25em] text-white font-medium">
                    Watch 00:55
                  </p>
                </div>
              </div>
            </>
          ) : (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title="Run Media Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </AnimateIn>

      <AnimateIn from="up" delay={100}>
        <p className="mt-3 text-md font-body text-blue transition-opacity duration-300 hover:opacity-60">
          The best 00:55 seconds video you&apos;ll see today.
        </p>
      </AnimateIn>
    </section>
  );
}
