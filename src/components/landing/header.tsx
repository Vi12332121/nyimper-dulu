import Link from "next/link";
import Logo from "../logo";
import { Button } from "../ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="#about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
          <Link href="#skills" className="transition-colors hover:text-foreground/80 text-foreground/60">Skills</Link>
          <Link href="#curriculum" className="transition-colors hover:text-foreground/80 text-foreground/60">Curriculum</Link>
          <Link href="#instructors" className="transition-colors hover:text-foreground/80 text-foreground/60">Instructors</Link>
        </nav>
        <Button className="font-bold bg-accent text-accent-foreground hover:bg-accent/90">Register Now</Button>
      </div>
    </header>
  );
};

export default Header;
