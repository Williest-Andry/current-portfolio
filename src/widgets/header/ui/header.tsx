import { Container } from "@/shared/ui/container";
import { DesktopNav } from "./desktop-nav";
import { HeaderLogo } from "./header-logo";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <HeaderLogo />
        <DesktopNav />
        <MobileMenu />
      </Container>
    </header>
  );
}
