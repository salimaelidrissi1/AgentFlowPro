import { Button } from "@/components/ui/button";

const portfolioItems = [
  {
    title: "Metro Realty Group",
    description: "Reduced onboarding time by 75% and increased agent retention by 40%",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Team celebrating success",
    overlayColor: "bg-primary/90"
  },
  {
    title: "Premier Properties",
    description: "Streamlined training processes and improved team productivity by 60%",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Agent using analytics",
    overlayColor: "bg-secondary/90"
  },
  {
    title: "Coastal Realty",
    description: "Achieved 99.9% data backup reliability and zero data loss incidents",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
    alt: "Modern real estate office",
    overlayColor: "bg-accent/90"
  }
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 fade-in" data-testid="portfolio-title">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto fade-in fade-in-delay-1" data-testid="portfolio-subtitle">
              See how real estate agencies have transformed their operations with RealtyFlow Pro.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((item, index) => (
              <div 
                key={item.title}
                className={`portfolio-item relative bg-muted rounded-xl overflow-hidden fade-in fade-in-delay-${index + 1}`}
                data-testid={`portfolio-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <img 
                  src={item.image} 
                  alt={item.alt} 
                  className="w-full h-48 object-cover" 
                />
                <div className={`portfolio-overlay absolute inset-0 ${item.overlayColor} flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300`}>
                  <div className="text-center text-white p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm mb-4">{item.description}</p>
                    <Button 
                      variant={item.title === "Coastal Realty" ? "secondary" : "default"}
                      size="sm"
                      className={item.title === "Coastal Realty" ? "bg-white text-accent" : "bg-accent text-accent-foreground"}
                      data-testid={`button-case-study-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      View Case Study
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              className="bg-primary text-primary-foreground hover:opacity-90"
              data-testid="button-view-all-cases"
            >
              View All Case Studies
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
