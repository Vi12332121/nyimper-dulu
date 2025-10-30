import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-center"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative container px-4 md:px-6 z-10">
        <div className="flex flex-col items-center space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl/none text-balance">
              Unlock Your Potential. Master the Future.
            </h1>
            <p className="mx-auto max-w-[700px] text-primary-foreground/80 md:text-xl">
              FutureSkills Camp offers immersive, project-based training in the most in-demand technologies. Go from learner to leader in just 12 weeks.
            </p>
          </div>
          <Button size="lg" className="h-12 px-8 text-base font-bold bg-accent text-accent-foreground hover:bg-accent/90">
            Start Your Journey
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
