import Image from "next/image";
import AnimateIn from "./AnimateIn";

const cases = [
  {
    name: "CASE ONE",
    image: "/nike-mercurial-1.jpg-1.png",
    description:
      "Shoemakers. Cobblers. Stitchers. Pattern engineers. They all partner with Nike in these unique facilities to perfect football boots — like the new Merc — for the game's most elite as well as everyday footballers around the world.",
  },
  {
    name: "CASE TWO",
    image: "/nike-mercurial-1.jpg.png",
    description:
      "Shoemakers. Cobblers. Stitchers. Pattern engineers. They all partner with Nike in these unique facilities to perfect football boots — like the new Merc — for the game's most elite as well as everyday footballers around the world.",
  },
  {
    name: "CASE THREE",
    image: "/nike-mercurial-1.jpg-2.png",
    description:
      "Shoemakers. Cobblers. Stitchers. Pattern engineers. They all partner with Nike in these unique facilities to perfect football boots — like the new Merc — for the game's most elite as well as everyday footballers around the world.",
  },
];

export default function FeatureWork() {
  return (
    <section className="px-4 py-8 md:px-10 md:py-16">
      <AnimateIn from="up">
        <div className="flex items-center justify-between mb-8">
          <h2
            className="font-heading font-black text-blue uppercase transition-all duration-500 hover:tracking-wider cursor-default"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          >
            FEATURE WORK
          </h2>
          <button className="group font-body text-blue text-sm border border-blue rounded-full px-5 py-2 hover:bg-blue hover:text-cream transition-all duration-300 flex items-center gap-2">
            <span className="hidden sm:inline">More cases</span>
            <span className="sm:hidden">More</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </AnimateIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-2">
        {cases.map((c, i) => (
          <AnimateIn key={c.name} from="up" delay={i * 150} className="group cursor-pointer">
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4/3" }}>
              <Image
                src={c.image}
                alt={c.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/40 transition-all duration-500 flex items-end p-5">
                <span className="font-heading font-black text-cream uppercase text-2xl opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  VIEW →
                </span>
              </div>
            </div>
            <h3
              className="font-heading font-black text-blue uppercase mt-4 transition-all duration-300 group-hover:tracking-wider"
              style={{ fontSize: "1.5rem" }}
            >
              {c.name}
            </h3>
            <p className="font-body text-blue text-xs mt-2 leading-relaxed transition-opacity duration-300 group-hover:opacity-60">
              {c.description}
            </p>
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
