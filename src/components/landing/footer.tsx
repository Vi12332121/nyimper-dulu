import Link from "next/link";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import Logo from "../logo";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-6">
        <div className="flex flex-col items-center gap-4 px-4 md:px-0 md:flex-row md:gap-2">
          <Logo className="text-primary-foreground" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built to bridge the future. © {new Date().getFullYear()} FutureSkills Camp Inc.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">
            <Facebook className="h-6 w-6" />
            <span className="sr-only">Facebook</span>
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">
            <Twitter className="h-6 w-6" />
            <span className="sr-only">Twitter</span>
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary-foreground transition-colors">
            <Linkedin className="h-6 w-6" />
            <span className="sr-only">LinkedIn</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
