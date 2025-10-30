import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
        <svg className="h-8 w-8 text-primary dark:text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 4H12V12H4V4ZM14 4H20V8H14V4ZM14 10H20V20H14V10ZM4 14H12V20H4V14Z"></path>
        </svg>
        <h2 className="font-display text-xl font-bold tracking-tight text-primary dark:text-white">futureskill<span className="font-extrabold text-accent-1">skills</span>camp</h2>
    </div>
  );
};

export default Logo;
