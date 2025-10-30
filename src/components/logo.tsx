import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold font-headline text-primary", className)}>
      <div className="flex h-8 w-8 items-end justify-end">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M8 24H13.3333V18.6667H8V24ZM18.6667 18.6667H24V13.3333H18.6667V18.6667ZM13.3333 13.3333H18.6667V8H13.3333V13.3333Z"
            className="fill-primary"
          />
           <path
            d="M8 24V18.6667H13.3333M18.6667 18.6667V13.3333H13.3333M13.3333 13.3333V8H18.6667"
            className="fill-accent"
          />
        </svg>
      </div>
      <span className="text-foreground">
        future<span className="font-extrabold text-accent">skills</span>camp
      </span>
    </div>
  );
};

export default Logo;
