import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wrench, Snowflake, Settings, Droplets, Gauge, CircleDot } from "lucide-react";
import mechanicImage from "@assets/stock_images/motorcycle_mechanic__3d02ce62.jpg";

interface Service {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: typeof Wrench;
  popular?: boolean;
}

// todo: remove mock functionality
const services: Service[] = [
  {
    id: "winterization",
    name: "Winterization Package",
    description: "Full prep for winter storage: fuel stabilizer, battery tender setup, tire care, and protective cover.",
    price: "From $129",
    icon: Snowflake,
    popular: true,
  },
  {
    id: "oil-change",
    name: "Oil & Filter Service",
    description: "Premium synthetic oil change with filter replacement. Includes 21-point inspection.",
    price: "From $89",
    icon: Droplets,
  },
  {
    id: "tire-swap",
    name: "Tire Mount & Balance",
    description: "Professional tire mounting and dynamic balancing. We can source tires or use yours.",
    price: "From $75/wheel",
    icon: CircleDot,
  },
  {
    id: "full-service",
    name: "Full Service",
    description: "Complete maintenance package: oil, brakes, chain, fluids, and comprehensive inspection.",
    price: "From $299",
    icon: Wrench,
  },
  {
    id: "spring-prep",
    name: "Spring Ready Package",
    description: "De-winterization, battery check, fluid top-up, and safety inspection to get you road-ready.",
    price: "From $149",
    icon: Gauge,
  },
  {
    id: "custom",
    name: "Custom Work",
    description: "Accessory installation, custom modifications, and specialty work. Get a quote for your project.",
    price: "Quote",
    icon: Settings,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
              data-testid="text-services-title"
            >
              Professional Maintenance
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Our certified technicians treat every bike like their own. From routine
              oil changes to complete overhauls, we keep you riding safe and smooth.
            </p>
            <div className="relative rounded-md overflow-hidden">
              <img
                src={mechanicImage}
                alt="Professional motorcycle maintenance"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">Expert Care</p>
                <p className="text-sm text-white/80">Factory-trained technicians</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((service) => (
              <Card
                key={service.id}
                className="hover-elevate"
                data-testid={`card-service-${service.id}`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 rounded-md bg-primary/10">
                      <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    {service.popular && (
                      <Badge className="ml-auto text-xs">Popular</Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-foreground">{service.price}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      data-testid={`button-book-${service.id}`}
                    >
                      Book
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
