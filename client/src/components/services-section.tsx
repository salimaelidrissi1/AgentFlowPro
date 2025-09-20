import { GraduationCap, Bot, Database, BarChart3, Smartphone, Headset, Check } from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "Interactive Training Modules",
    description: "Engaging, self-paced training courses covering everything from CRM basics to advanced sales techniques.",
    features: ["Video-based learning", "Progress tracking", "Certification system"],
    color: "bg-primary text-primary-foreground"
  },
  {
    icon: Bot,
    title: "Automated Workflows",
    description: "Smart automation that handles routine tasks, document generation, and follow-up reminders.",
    features: ["Document templates", "Email automation", "Task scheduling"],
    color: "bg-secondary text-secondary-foreground"
  },
  {
    icon: Database,
    title: "Secure Data Management",
    description: "Enterprise-level security with automated backups, compliance tracking, and disaster recovery.",
    features: ["256-bit encryption", "Daily backups", "GDPR compliant"],
    color: "bg-accent text-accent-foreground"
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Comprehensive reporting and analytics to track agent performance and identify improvement opportunities.",
    features: ["Real-time dashboards", "Custom reports", "Goal tracking"],
    color: "bg-primary text-primary-foreground"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Access your training materials and manage your team from anywhere with our responsive mobile platform.",
    features: ["Native mobile apps", "Offline capabilities", "Push notifications"],
    color: "bg-secondary text-secondary-foreground"
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "Dedicated support team available around the clock to help you maximize your platform usage.",
    features: ["Live chat support", "Phone support", "Knowledge base"],
    color: "bg-accent text-accent-foreground"
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 fade-in" data-testid="services-title">
              Comprehensive Training Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto fade-in fade-in-delay-1" data-testid="services-subtitle">
              Everything you need to build, train, and manage a high-performing real estate team.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={service.title}
                  className={`service-card bg-card p-8 rounded-xl border border-border fade-in fade-in-delay-${(index % 3) + 1}`}
                  data-testid={`service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`${service.color} p-4 rounded-lg inline-block mb-6`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <Check className="h-4 w-4 text-secondary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
