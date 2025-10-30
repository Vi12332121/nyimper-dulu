import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CheckCircle2 } from "lucide-react";

const curriculumData = [
  {
    value: "item-1",
    title: "Innovative Teaching Methodology",
    content: "We believe in learning by doing. Our methodology combines expert-led instruction with hands-on, project-based work. You won't just learn theory; you'll build real-world applications and solve complex problems, ensuring you're job-ready from day one.",
    points: [
      "Project-Based Learning",
      "Collaborative Team Sprints",
      "1-on-1 Mentorship",
      "Peer Code Reviews",
    ]
  },
  {
    value: "item-2",
    title: "Core Curriculum Modules",
    content: "Our curriculum is dynamically updated to reflect the latest industry trends. We cover the full stack of modern development, from foundational principles to advanced deployment and AI integration.",
    points: [
      "AI & Machine Learning Fundamentals",
      "Advanced Data Analytics & Visualization",
      "Full-Stack Web Development",
      "UX/UI Design Principles",
    ]
  },
  {
    value: "item-3",
    title: "Hands-On Capstone Project",
    content: "The culmination of your learning is the Capstone Project. You'll work in a small team to conceive, design, build, and deploy a full-fledged application, simulating a real-world startup environment and providing a standout piece for your portfolio.",
    points: [
      "Ideation & Product Scoping",
      "Agile Development Cycles",
      "Public Demonstration & Pitch",
      "Portfolio-Ready Showcase",
    ]
  },
];


const Curriculum = () => {
  return (
    <section id="curriculum" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
              Learn by Building
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our curriculum is designed to be intensely practical. We focus on the skills and methodologies that companies are hiring for right now.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl py-12">
          <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
            {curriculumData.map(item => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="text-xl font-headline">
                  {item.title}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  <p className="pb-4">{item.content}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.points.map(point => (
                        <li key={point} className="flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5 text-accent" />
                            <span className="font-medium">{point}</span>
                        </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
