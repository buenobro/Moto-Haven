import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

interface MembershipTier {
  id: string;
  name: string;
  price: number;
  description: string;
  features: { name: string; included: boolean }[];
  popular?: boolean;
  ctaText: string;
}

// todo: remove mock functionality
const tiers: MembershipTier[] = [
  {
    id: "basic",
    name: "Rider",
    price: 0,
    description: "Access to community events and basic perks",
    features: [
      { name: "Community event access", included: true },
      { name: "Member newsletter", included: true },
      { name: "10% off merchandise", included: true },
      { name: "Storage discount", included: false },
      { name: "Priority booking", included: false },
      { name: "Free annual inspection", included: false },
      { name: "Garage workspace access", included: false },
    ],
    ctaText: "Join Free",
  },
  {
    id: "premium",
    name: "Club Member",
    price: 49,
    description: "Full access to storage discounts and priority service",
    features: [
      { name: "Community event access", included: true },
      { name: "Member newsletter", included: true },
      { name: "15% off merchandise", included: true },
      { name: "10% storage discount", included: true },
      { name: "Priority booking", included: true },
      { name: "Free annual inspection", included: true },
      { name: "Garage workspace access", included: false },
    ],
    popular: true,
    ctaText: "Get Started",
  },
  {
    id: "vip",
    name: "VIP",
    price: 99,
    description: "The ultimate rider experience with exclusive perks",
    features: [
      { name: "Community event access", included: true },
      { name: "Member newsletter", included: true },
      { name: "20% off merchandise", included: true },
      { name: "15% storage discount", included: true },
      { name: "Priority booking", included: true },
      { name: "Free annual inspection", included: true },
      { name: "Garage workspace access", included: true },
    ],
    ctaText: "Go VIP",
  },
];

export default function MembershipSection() {
  return (
    <section id="membership" className="py-20 bg-background" data-testid="section-membership">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
            data-testid="text-membership-title"
          >
            Join the Club
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            More than storage, we're a community. Choose your membership and unlock
            exclusive benefits, events, and rider perks.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier) => (
            <Card
              key={tier.id}
              className={`flex flex-col ${tier.popular ? "ring-2 ring-primary" : ""}`}
              data-testid={`card-membership-${tier.id}`}
            >
              <CardHeader className="text-center pb-4">
                {tier.popular && (
                  <Badge className="mx-auto mb-2" data-testid="badge-recommended">
                    Recommended
                  </Badge>
                )}
                <h3 className="text-2xl font-bold text-foreground">{tier.name}</h3>
                <div className="mt-2">
                  <span className="text-4xl font-bold text-foreground">${tier.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{tier.description}</p>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ul className="space-y-3 mb-6 flex-1">
                  {tier.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className={`flex items-center gap-2 text-sm ${
                        feature.included ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {feature.included ? (
                        <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      ) : (
                        <X className="h-4 w-4 text-muted-foreground/50 flex-shrink-0" />
                      )}
                      <span className={feature.included ? "" : "line-through opacity-60"}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={tier.popular ? "default" : "outline"}
                  data-testid={`button-join-${tier.id}`}
                >
                  {tier.ctaText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
