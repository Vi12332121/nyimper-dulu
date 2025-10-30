import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";

const instructorsData = [
  {
    id: 'jane',
    name: "Dr. Jane Doe",
    title: "Lead AI/ML Instructor",
    bio: "With a PhD in Computer Science from MIT, Jane leads our AI curriculum, bringing over a decade of industry experience from Google's DeepMind.",
    imageId: 'instructor-jane'
  },
  {
    id: 'john',
    name: "John Smith",
    title: "Head of Web Development",
    bio: "John is a full-stack virtuoso who has built and sold two tech startups. He's passionate about clean code and scalable architectures.",
    imageId: 'instructor-john'
  },
  {
    id: 'alex',
    name: "Alex Ray",
    title: "UX & Design Thinking Lead",
    bio: "A former designer at Apple, Alex believes that great products are born from empathy. Alex's workshops are a masterclass in human-centered design.",
    imageId: 'instructor-alex'
  }
];

const Instructors = () => {
  return (
    <section id="instructors" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
              Meet Your Mentors
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our instructors are not just teachers; they are industry leaders, innovators, and mentors committed to your success.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {instructorsData.map((instructor) => {
            const image = PlaceHolderImages.find(img => img.id === instructor.imageId);
            return (
              <Card key={instructor.id} className="flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="items-center">
                  <Avatar className="h-24 w-24 mb-4">
                    {image && <AvatarImage src={image.imageUrl} alt={instructor.name} data-ai-hint={image.imageHint} />}
                    <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="font-headline text-2xl">{instructor.name}</CardTitle>
                  <CardDescription className="text-primary font-semibold">{instructor.title}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{instructor.bio}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Instructors;
