'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getPersonalizedReasons, type State } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect, useRef, useState } from 'react';
import { Bot, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? (
        <>
          <span className="animate-spin mr-2">
            <Bot className="h-5 w-5" />
          </span>
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-5 w-5" />
          Get Personalized Advice
        </>
      )}
    </Button>
  );
}

const Personalizer = () => {
  const [state, formAction] = useFormState<State, FormData>(getPersonalizedReasons, undefined);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [displayedState, setDisplayedState] = useState<State | undefined>(undefined);

  useEffect(() => {
    if(!state) return;
    
    if (state.message === 'Validation failed. Please check your inputs.' && state.errors) {
      const errorMessages = Object.values(state.errors).flat().join('\n');
      toast({
        title: 'Input Error',
        description: errorMessages || state.message,
        variant: 'destructive',
      });
    }

    if (state.reasons) {
        formRef.current?.reset();
    }

    setDisplayedState(state);

  }, [state, toast]);


  return (
    <section id="personalizer" className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container grid items-center justify-center gap-8 px-4 text-center md:px-6 lg:grid-cols-2 lg:text-left lg:gap-16">
        <div className="space-y-4">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-balance">
            Is FutureSkills Camp Right For You?
          </h2>
          <p className="text-primary-foreground/80 md:text-xl/relaxed">
            Answer three simple questions, and our AI-powered counselor will give you personalized reasons why our camp is the perfect next step for your career.
          </p>
        </div>

        <Card className="w-full max-w-lg">
          <form ref={formRef} action={formAction}>
            <CardHeader>
              <CardTitle className="font-headline">Your Career Profile</CardTitle>
              <CardDescription>Let our AI find your path.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-left">
              <div className="space-y-2">
                <Label htmlFor="age">Your Age</Label>
                <Input id="age" name="age" type="number" placeholder="e.g., 25" required />
                {displayedState?.errors?.age && <p className="text-sm font-medium text-red-400">{displayedState.errors.age[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentSkills">Current Skills</Label>
                <Textarea id="currentSkills" name="currentSkills" placeholder="e.g., Python, data analysis, project management" required />
                {displayedState?.errors?.currentSkills && <p className="text-sm font-medium text-red-400">{displayedState.errors.currentSkills[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Your Experience</Label>
                <Textarea id="experience" name="experience" placeholder="e.g., 2 years as a marketing analyst, recent graduate" required />
                {displayedState?.errors?.experience && <p className="text-sm font-medium text-red-400">{displayedState.errors.experience[0]}</p>}
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <SubmitButton />
               {displayedState?.errors?._form && <p className="text-sm font-medium text-red-400">{displayedState.errors._form[0]}</p>}
            </CardFooter>
          </form>

           {displayedState?.reasons && (
            <div key={displayedState.timestamp} className={cn("p-6 pt-0 animate-in fade-in-50 slide-in-from-bottom-5")}>
                 <Card className="bg-secondary/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 font-headline"><Bot /> Your Personalized Insight</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{displayedState.reasons}</p>
                    </CardContent>
                 </Card>
            </div>
           )}
        </Card>
      </div>
    </section>
  );
};

export default Personalizer;
