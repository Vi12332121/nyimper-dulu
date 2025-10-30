import Image from "next/image";
import { Card } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";

const About = () => {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us-image');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Bridge the Skills Gap, Build Your Future
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              FutureSkills Camp was founded on a simple principle: education should prepare you for the future, not the past. We provide immersive, project-based learning experiences in high-demand tech fields to equip our students with the tools they need to thrive in tomorrow's workforce.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our mission is to make future-proof skills accessible to everyone, fostering a community of innovators, problem-solvers, and leaders.
            </p>
            <Button size="lg">Learn More</Button>
          </div>
          <div className="flex justify-center">
            {aboutImage && (
              <Card className="overflow-hidden rounded-xl shadow-2xl">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={400}
                  className="aspect-[3/2] object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
