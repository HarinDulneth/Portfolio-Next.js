import Navbar from "../components/ui/navbar";
import HeroIllustration from "../components/ui/hero-illustration";

/*
 * Hero: pale blue page, full-width header, a centred three-line headline with one gradient word,
 * and the line-art scene below it (see hero-illustration.tsx).
 */
export default function Home() {
  return (
    <div className="relative w-full overflow-hidden bg-[#F4F9FF]">
      <Navbar />

      <div className="px-6 pt-24 text-center md:pt-[112px]">
        <h1 className="mx-auto max-w-[900px] text-[clamp(28px,8.4vw,36px)] leading-[1.15] font-normal tracking-[-0.8px] text-balance text-black sm:text-5xl sm:leading-[56px] sm:tracking-[-1px] lg:text-[60px] lg:leading-[64px] lg:tracking-[-1.2px]">
          Transforming concepts <br />
          into seamless <br />
          <span className="hero-gradient-text">experiences</span>
        </h1>
      </div>

      <HeroIllustration />
    </div>
  );
}
