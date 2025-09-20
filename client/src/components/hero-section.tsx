import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="gradient-bg py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in" data-testid="hero-title">
            Streamline Your Real Estate Team Training
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 fade-in fade-in-delay-1" data-testid="hero-subtitle">
            Automate employee onboarding, secure data backup, and accelerate team performance with our comprehensive real estate management platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in fade-in-delay-2">
            <Button 
              size="lg"
              className="bg-accent text-accent-foreground px-8 py-4 text-lg font-semibold hover:opacity-90"
              data-testid="button-start-trial"
            >
              Start Free Trial
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-primary"
              data-testid="button-watch-demo"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>
          <div className="mt-12 fade-in fade-in-delay-3">
            <img 
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600" 
              alt="Modern real estate office environment" 
              className="rounded-xl shadow-2xl mx-auto max-w-4xl w-full"
              data-testid="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
