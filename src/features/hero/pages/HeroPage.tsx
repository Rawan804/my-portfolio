import { SITE } from "@/shared/config/site";
import { Button } from "@/shared/components/Button";
import { CoffeeCup } from "../components/CoffeeCup";
import { useCups } from "../hooks/useCups";

export function HeroPage() {
  const { cups, boost, sip } = useCups();
  return (
    <section className="grid min-h-[85vh] items-center gap-8 text-[#3b2417] md:grid-cols-2">
      <div>
        <p className="text-lg">Hi, I'm</p>
        <h1 className="text-5xl font-bold md:text-6xl">{SITE.name}</h1>
        <p className="mt-2 text-xl font-medium">{SITE.role}</p>
        <p className="mt-4 max-w-xl leading-relaxed">{SITE.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="#projects">See my work</Button>
          <Button href={SITE.cvUrl} download variant="soft">Download CV</Button>
        </div>
      </div>
      <div className="text-center">
        <CoffeeCup boost={boost} onClick={sip} />
        <p className="mt-2 text-sm opacity-80">☕ Cups while building this site: {cups} (tap the cup)</p>
      </div>
    </section>
  );
}
