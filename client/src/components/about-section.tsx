import { Users, Shield, TrendingUp } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 fade-in" data-testid="about-title">
              Why Choose RealtyFlow Pro?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto fade-in fade-in-delay-1" data-testid="about-subtitle">
              Built specifically for real estate professionals, our platform combines cutting-edge automation with intuitive design to transform how you manage your team.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in fade-in-delay-2">
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Real estate team collaboration" 
                className="rounded-xl shadow-lg w-full"
                data-testid="about-image"
              />
            </div>
            
            <div className="space-y-8 fade-in fade-in-delay-3">
              <div className="flex items-start space-x-4" data-testid="feature-onboarding">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Streamlined Onboarding</h3>
                  <p className="text-muted-foreground">Reduce new agent training time by 70% with our automated onboarding workflows and interactive training modules.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="feature-backup">
                <div className="bg-secondary text-secondary-foreground p-3 rounded-lg">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Automated Backup & Recovery</h3>
                  <p className="text-muted-foreground">Enterprise-grade data protection with automated daily backups and instant recovery capabilities.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="feature-analytics">
                <div className="bg-accent text-accent-foreground p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Performance Analytics</h3>
                  <p className="text-muted-foreground">Track team performance, identify training gaps, and optimize your operations with detailed analytics.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
