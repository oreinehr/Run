export default function HeroSection() {
  return (
    <section className="px-4 pt-10 pb-6 md:px-10 md:pt-16 md:pb-10 overflow-hidden">
      <div className="relative">
        <h1
          className="font-heading font-black text-blue uppercase leading-[0.88] anim-fade-up transition-all duration-500 hover:tracking-wide cursor-default"
          style={{ fontSize: "clamp(3rem, 13vw, 11.5rem)" }}
        >
          NO ONE&rsquo;S
          <br />
          GONNA RUN
          <br />
          FOR YOU
        </h1>
        <p
          className="font-body italic text-blue mt-4 md:mt-0 md:absolute md:right-0 anim-fade-right anim-delay-3 transition-opacity duration-300 hover:opacity-60"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.5rem)",
            bottom: "0.15em",
          }}
        >
          Do your best.
        </p>
      </div>
    </section>
  );
}
