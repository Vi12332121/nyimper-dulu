import { Button } from "@/components/ui/button";

const Cta = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight">
            Ready to Future-Proof Your Career?
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Don't wait for the future to happen. Build it. Register for our next cohort and take the first step towards a more secure and fulfilling career.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm space-y-2">
           <Button type="submit" size="lg" className="w-full font-bold text-lg py-6 bg-accent text-accent-foreground hover:bg-accent/90">
                Register for Camp
            </Button>
        </div>
      </div>
    </section>
  );
};

export default Cta;
