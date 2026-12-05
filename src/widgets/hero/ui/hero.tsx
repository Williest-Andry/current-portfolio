import { Container } from "@/shared/ui/container";
import { Divider } from "@/shared/ui/divider";
import { HeroActions } from "./hero-actions";
import { HeroAvailability } from "./hero-availability";
import { HeroHeading } from "./hero-heading";
import { HeroIntro } from "./hero-intro";

export function Hero() {
  return (
    <section
      id="presentation"
      aria-labelledby="hero-title"
      className="scroll-mt-16 pt-10 sm:pt-14 lg:pt-20"
    >
      <Container>
        <HeroAvailability />
        <HeroHeading />
        <HeroIntro />
        <HeroActions />
        <Divider className="mt-12 sm:mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}
