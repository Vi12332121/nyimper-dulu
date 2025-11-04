
import { cn } from "@/lib/utils";
import Image from "next/image";

const FooterLogo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
        <Image
            src="https://firebasestorage.googleapis.com/v0/b/studio-2259320506-a012a.firebasestorage.app/o/public%2Flogo%20FSCwhte%20horizontal.png?alt=media&token=cf427753-5583-48bf-afca-1603b3df6c78"
            alt="FutureSkills Camp Logo"
            width={180}
            height={40}
            className="h-10 w-auto"
            priority
        />
    </div>
  );
};

export default FooterLogo;
