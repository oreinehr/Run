import Image from "next/image";
import AnimateIn from "./AnimateIn";

export default function AboutSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 px-4 py-8 gap-8 md:px-10 md:py-16 md:gap-16 items-center">
      <AnimateIn from="left">
        <div className="relative overflow-hidden group h-[320px] md:h-[900px]">
          <Image
            src="/motion.png"
            alt="See you on the streets"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/10 transition-all duration-500" />
        </div>
      </AnimateIn>

      <AnimateIn from="right" delay={150}>
        <div className="flex flex-col justify-center">
          <h2
            className="font-heading font-black text-blue uppercase leading-tight transition-all duration-500 hover:tracking-wide cursor-default"
            style={{ fontSize: "clamp(2.5rem, 4vw, 4.2rem)" }}
          >
            &ldquo;SEE YOU ON THE STREETS&rdquo;
          </h2>
          <p className="font-body text-blue text-sm mt-6 leading-relaxed max-w-sm transition-opacity duration-300 hover:opacity-70">
            We&apos;ve improved and grown. Looking ahead to the future, always remembering where we came from.
            This is our story.
          </p>
          <button className="group mt-8 w-fit px-6 py-2 border border-blue text-blue font-body text-sm rounded-full hover:bg-blue hover:text-cream transition-all duration-300 flex items-center gap-2">
            About
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </AnimateIn>
    </section>
  );
}
