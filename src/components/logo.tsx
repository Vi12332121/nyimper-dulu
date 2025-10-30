import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-3", className)}>
        <svg className="h-8 w-8 text-primary dark:text-white" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M4 10.8V20a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H7"></path><path d="m20 21-4.243-4.243"></path><path d="m21.5 12.5-2-2"></path><path d="m15 2-3.414 3.414"></path><path d="M12 11 8.5 7.5"></path><path d="M13.5 14.5 11 12"></path><path d="M11 2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-2"></path><path d="m20 7.5-2-2"></path></svg>
        <h2 className="font-display text-xl font-bold tracking-tight text-primary dark:text-white">futureskill<span className="font-extrabold text-accent-1">skills</span>camp</h2>
    </div>
  );
};

export default Logo;
