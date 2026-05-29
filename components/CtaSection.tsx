"use client";

import { QRCodeSVG } from "qrcode.react";
import AnimateIn from "./AnimateIn";

export default function CtaSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 px-4 py-12 gap-10 md:px-10 md:py-24 md:gap-16 items-center">
      {/* On mobile: text first, QR second */}
      <AnimateIn from="right" delay={150} className="order-1 md:order-2">
        <div>
          <h2
            className="font-heading font-black text-blue uppercase leading-tight transition-all duration-500 hover:tracking-wide cursor-default"
            style={{ fontSize: "clamp(3rem, 6vw, 6.5rem)" }}
          >
            ONE PACE. ONE COMMUNITY.
          </h2>
          <p
            className="font-body text-blue mt-4 transition-opacity duration-300 hover:opacity-60"
            style={{ fontSize: "clamp(1.2rem, 2vw, 1.8rem)" }}
          >
            Scan the QR code
            <br />
            to get in touch.
          </p>
        </div>
      </AnimateIn>

      <AnimateIn from="left" className="order-2 md:order-1 flex justify-center">
        <div className="transition-all duration-500 hover:scale-105 hover:drop-shadow-[0_0_24px_rgba(89,102,230,0.35)] cursor-pointer">
          <QRCodeSVG
            value="https://run.com"
            size={220}
            fgColor="#5966E6"
            bgColor="#F5EBE2"
            level="H"
          />
        </div>
      </AnimateIn>
    </section>
  );
}
