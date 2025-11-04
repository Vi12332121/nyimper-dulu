import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
        <Image
            src="https://firebasestorage.googleapis.com/v0/b/studio-2259320506-a012a.firebasestorage.app/o/public%2Fpublic_logo.png?alt=media&token=bb47aaa6-b7bf-4674-9ce9-7abaff0c0b92"
            alt="FutureSkills Camp Logo"
            width={180}
            height={40}
            className="h-10 w-auto"
            priority
        />
    </div>
  );
};

export default Logo;
