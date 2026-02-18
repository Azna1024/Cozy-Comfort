import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Factory, Truck, Store, Target, Users, Zap } from "lucide-react";

const About = () => {
  const teamValues = [
    {
      icon: <Target className="h-6 w-6 text-primary" />,
      title: "Our Mission",
      description:
        "To simplify and digitize the blanket supply chain, connecting manufacturers, distributors, and sellers on a single platform.",
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "Collaboration",
      description:
        "We believe in seamless collaboration between all stakeholders to ensure efficient operations and timely deliveries.",
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Innovation",
      description:
        "Leveraging modern technology to provide real-time tracking, analytics, and smart inventory management.",
    },
  ];

  const roles = [
    {
      icon: <Factory className="h-8 w-8 text-primary" />,
      title: "Manufacturers",
      description:
        "Create and manage blanket products, set pricing, and monitor inventory levels across the supply chain.",
    },
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: "Distributors",
      description:
        "Receive and process orders from sellers, manage stock distribution, and handle fulfillment operations.",
    },
    {
      icon: <Store className="h-8 w-8 text-primary" />,
      title: "Sellers",
      description:
        "Browse available blankets, place orders with distributors, and track order status in real-time.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-4">
            About <span className="text-primary">CozyComfort</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive supply chain management platform designed specifically for the
            blanket manufacturing and distribution industry.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {teamValues.map((value) => (
            <Card key={value.title} className="border-border">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent mb-4">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card border-y border-border">
        <div className="container mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold font-serif text-foreground text-center mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {roles.map((role, index) => (
              <div key={role.title} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-accent mb-4">
                  {role.icon}
                </div>
                <div className="absolute -top-2 -right-2 md:right-auto md:-left-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{role.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
