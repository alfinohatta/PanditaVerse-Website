import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Explorer',
    price: '$99',
    unit: 'per workshop',
    description: 'Perfect for individuals looking to dip their toes into transformative learning.',
    features: ['Access to one public workshop', 'Digital workbook and materials', 'Community forum access'],
    isFeatured: false,
  },
  {
    name: 'Accelerator',
    price: '$499',
    unit: 'per month',
    description: 'Designed for teams and small groups ready to accelerate their growth.',
    features: [
      'Team access to all public workshops',
      'One group coaching session per month',
      'Customized learning path',
      'Priority support',
    ],
    isFeatured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: 'plan',
    description: 'A bespoke partnership for organizations committed to systemic transformation.',
    features: [
      'Unlimited access for your organization',
      'Dedicated transformation coach',
      'Strategic consulting hours',
      'Custom content and publishing',
    ],
    isFeatured: false,
  },
];

export default function PricingSection({ id }: { id: string }) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Flexible Pricing for Every Goal</h2>
          <p className="mt-4 text-lg leading-8 text-foreground/80">
            Choose the path that's right for you or your organization. Let's start the journey.
          </p>
        </div>
        <div className="grid max-w-md grid-cols-1 gap-8 mx-auto lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isFeatured ? 'border-primary ring-2 ring-primary' : ''}`}>
              <CardHeader className="flex-grow-0">
                <CardTitle className="font-headline">{tier.name}</CardTitle>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                  {tier.unit && <span className="ml-1 text-sm font-semibold text-muted-foreground">{tier.unit}</span>}
                </div>
                <CardDescription className="mt-2">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={`w-full ${tier.isFeatured ? 'bg-primary hover:bg-primary/90' : 'bg-secondary hover:bg-secondary/80'}`}>
                  {tier.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
