import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Factory,
  Truck,
  Store,
  ArrowRight,
  Package,
  BarChart3,
  Shield,
  CheckCircle2,
  Layers,
  Globe,
  Zap,
} from "lucide-react";

const Home = () => {
  const roles = [
    {
      title: "Manufacturer",
      description:
        "Create and manage your blanket inventory. Add new products, update pricing, and monitor stock levels across your entire catalog.",
      icon: <Factory className="h-7 w-7" />,
      link: "/login",
      badge: "Production",
    },
    {
      title: "Distributor",
      description:
        "Manage distribution inventory and process orders from sellers. Approve, reject, or fulfill orders with real-time stock tracking.",
      icon: <Truck className="h-7 w-7" />,
      link: "/login",
      badge: "Logistics",
    },
    {
      title: "Seller",
      description:
        "Browse the complete blanket catalog, place orders with distributors, and track your deliveries from placement to fulfillment.",
      icon: <Store className="h-7 w-7" />,
      link: "/login",
      badge: "Retail",
    },
  ];

  const features = [
    {
      icon: <Package className="h-6 w-6 text-primary" />,
      title: "Inventory Management",
      description:
        "Track stock levels in real-time across the entire supply chain from manufacturer to seller.",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-primary" />,
      title: "Order Tracking",
      description:
        "Monitor order status from placement through approval to final fulfillment seamlessly.",
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Secure & Reliable",
      description:
        "Enterprise-grade security ensuring all your supply chain data remains protected.",
    },
    {
      icon: <Layers className="h-6 w-6 text-primary" />,
      title: "Multi-Role Access",
      description:
        "Dedicated portals for manufacturers, distributors, and sellers with role-specific features.",
    },
    {
      icon: <Globe className="h-6 w-6 text-primary" />,
      title: "Centralized Platform",
      description:
        "Replace emails, phone calls, and spreadsheets with one unified digital solution.",
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Instant Updates",
      description:
        "Real-time notifications and status changes keep everyone in the loop instantly.",
    },
  ];

  const stats = [
    { label: "Active Manufacturers", value: "50+" },
    { label: "Distributors Onboarded", value: "200+" },
    { label: "Sellers Connected", value: "1,000+" },
    { label: "Orders Processed", value: "25K+" },
  ];

  const steps = [
    {
      step: "01",
      title: "Register & Login",
      description: "Create your account and select your role in the supply chain.",
    },
    {
      step: "02",
      title: "Manage Catalog",
      description: "Manufacturers add products; distributors and sellers browse and order.",
    },
    {
      step: "03",
      title: "Place Orders",
      description: "Sellers place orders with distributors who process and fulfill them.",
    },
    {
      step: "04",
      title: "Track & Deliver",
      description: "Monitor order status in real-time from placement to delivery.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/30 to-background" />
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-accent/20 blur-3xl" />

        <div className="container relative mx-auto px-4 py-24 lg:py-32 text-center">
          <Badge variant="outline" className="mb-6 px-4 py-1.5 text-sm font-medium border-primary/30">
            <Package className="h-3.5 w-3.5 mr-1.5" />
            Blanket Supply Chain Management
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif text-foreground mb-6 leading-tight max-w-4xl mx-auto">
            Streamline Your
            <br />
            <span className="text-primary">Supply Chain</span> Operations
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            CozyComfort connects manufacturers, distributors, and sellers on a single
            platform — replacing emails, phone calls, and spreadsheets with efficient
            digital workflows.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="hero" asChild className="text-base px-8">
              <Link to="/register">
                Get Started Free
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-base px-8">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            No credit card required
            <span className="mx-2">•</span>
            <CheckCircle2 className="h-4 w-4 text-primary" />
            Free to start
            <span className="mx-2">•</span>
            <CheckCircle2 className="h-4 w-4 text-primary" />
            SOC compliant
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-primary font-serif">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Cards */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <Badge variant="outline" className="mb-4 px-3 py-1 text-xs font-medium border-primary/30">
            Role-Based Access
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
            Choose Your Portal
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-lg">
            Access your personalized dashboard based on your role in the supply chain.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {roles.map((role) => (
            <Card
              key={role.title}
              className="group relative overflow-hidden hover:shadow-xl transition-all duration-500 border-border hover:border-primary/40"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="relative p-8 text-center">
                <Badge variant="secondary" className="mb-5 text-xs">
                  {role.badge}
                </Badge>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent text-primary mb-5 group-hover:scale-110 transition-transform duration-300">
                  {role.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{role.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {role.description}
                </p>
                <Button asChild className="w-full group-hover:shadow-md transition-all duration-300">
                  <Link to={role.link}>
                    Enter Dashboard
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card border-y border-border">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-14">
            <Badge variant="outline" className="mb-4 px-3 py-1 text-xs font-medium border-primary/30">
              Simple Process
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-lg">
              Get started in four simple steps and transform your supply chain.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {steps.map((item, i) => (
              <div key={item.step} className="relative text-center group">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
                )}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground font-bold text-lg mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                  {item.step}
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-14">
          <Badge variant="outline" className="mb-4 px-3 py-1 text-xs font-medium border-primary/30">
            Platform Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
            Why CozyComfort?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-lg">
            Built specifically for the blanket manufacturing and distribution industry.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-border hover:border-primary/30 hover:shadow-md transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-20">
          <Card className="max-w-3xl mx-auto overflow-hidden border-primary/20">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/20 to-primary/5" />
              <CardContent className="relative p-10 md:p-14 text-center">
                <h2 className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4">
                  Ready to Transform Your Supply Chain?
                </h2>
                <p className="text-muted-foreground mb-8 text-lg max-w-xl mx-auto">
                  Join CozyComfort today and experience seamless blanket supply chain
                  management from production to delivery.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" variant="hero" asChild className="text-base px-8">
                    <Link to="/register">
                      Create Free Account
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild className="text-base px-8">
                    <Link to="/contact">Contact Sales</Link>
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
