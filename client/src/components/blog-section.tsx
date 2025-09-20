import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    title: "5 Ways AI is Transforming Real Estate Training",
    description: "Discover how artificial intelligence is revolutionizing the way real estate agencies train their teams and improve performance.",
    date: "December 15, 2024",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
    alt: "Real estate data analysis"
  },
  {
    title: "The Complete Guide to Real Estate Onboarding",
    description: "Learn best practices for onboarding new agents and setting them up for long-term success in your agency.",
    date: "December 12, 2024",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
    alt: "Team training session"
  },
  {
    title: "Data Security Best Practices for Real Estate",
    description: "Protect your clients' sensitive information with these essential data security and backup strategies.",
    date: "December 10, 2024",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
    alt: "Data security and backup"
  }
];

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 fade-in" data-testid="blog-title">
              Latest Insights
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto fade-in fade-in-delay-1" data-testid="blog-subtitle">
              Stay updated with the latest trends in real estate technology and team management best practices.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article 
                key={post.title}
                className={`bg-card rounded-xl border border-border overflow-hidden fade-in fade-in-delay-${index + 1}`}
                data-testid={`blog-post-${post.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
              >
                <img 
                  src={post.image} 
                  alt={post.alt} 
                  className="w-full h-48 object-cover" 
                />
                <div className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {post.description}
                  </p>
                  <Button 
                    variant="link" 
                    className="text-primary hover:text-accent p-0 h-auto font-medium"
                    data-testid={`button-read-more-${post.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                  >
                    Read More 
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              className="bg-primary text-primary-foreground hover:opacity-90"
              data-testid="button-view-all-articles"
            >
              View All Articles
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
