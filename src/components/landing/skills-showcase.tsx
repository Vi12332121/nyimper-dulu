'use client';

import * as React from 'react';
import { useState, useMemo } from 'react';
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BrainCircuit, Code, Palette, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

const skillsData = [
  {
    title: "AI & Machine Learning",
    description: "Master foundational AI concepts and build intelligent systems with Python, TensorFlow, and PyTorch.",
    isNew: true,
    category: "Technical",
    imageId: 'skill-ai',
    icon: <BrainCircuit className="h-8 w-8 text-primary" />
  },
  {
    title: "Data Science & Analytics",
    description: "Learn to extract insights from data using advanced statistical modeling and visualization techniques.",
    isNew: false,
    category: "Technical",
    imageId: 'skill-data',
    icon: <Code className="h-8 w-8 text-primary" />
  },
  {
    title: "UX/UI Design",
    description: "Craft intuitive and beautiful user interfaces with a focus on user research, prototyping, and design systems.",
    isNew: true,
    category: "Creative",
    imageId: 'skill-ux',
    icon: <Palette className="h-8 w-8 text-primary" />
  },
  {
    title: "Leadership & Collaboration",
    description: "Develop crucial soft skills for leading teams, managing projects, and fostering a collaborative environment.",
    isNew: false,
    category: "Soft Skills",
    imageId: 'skill-leadership',
    icon: <Users className="h-8 w-8 text-human-coral" />
  }
];

const SkillsShowcase = () => {
  const [showNewOnly, setShowNewOnly] = useState(false);

  const filteredSkills = useMemo(() => {
    if (showNewOnly) {
      return skillsData.filter(skill => skill.isNew);
    }
    return skillsData;
  }, [showNewOnly]);

  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Skills for the Future</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We teach the most in-demand skills at the intersection of technology, design, and business.
            </p>
          </div>
          <div className="flex items-center space-x-2 pt-4">
            <Switch id="new-skills" checked={showNewOnly} onCheckedChange={setShowNewOnly} />
            <Label htmlFor="new-skills" className="text-lg">Show only new skills</Label>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-12">
          {filteredSkills.map(skill => {
            const image = PlaceHolderImages.find(img => img.id === skill.imageId);
            return (
              <Card key={skill.title} className="overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                {image && (
                  <div className="relative">
                    <Image
                      src={image.imageUrl}
                      alt={skill.title}
                      width={400}
                      height={300}
                      className="aspect-[4/3] object-cover"
                      data-ai-hint={image.imageHint}
                    />
                    {skill.isNew && (
                      <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground font-bold">NEW</Badge>
                    )}
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="font-headline text-xl flex-1">{skill.title}</CardTitle>
                    {React.cloneElement(skill.icon, { className: cn('h-10 w-10', skill.category === 'Soft Skills' && 'text-human-coral') })}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground flex-grow">{skill.description}</p>
                   <Button variant="link" className="p-0 h-auto self-start mt-4 font-bold text-primary">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                   </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsShowcase;