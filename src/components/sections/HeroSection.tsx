import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, TrendingUp, Users } from 'lucide-react';
import PanditaSphere from '../3d/PanditaSphere';
import AnimatedCounter from '../ui/animated-counter';

const stats = [
    {
      icon: Globe,
      value: 50,
      label: 'Global Reach',
      suffix: '+ Countries',
    },
    {
      icon: TrendingUp,
      value: 500,
      label: 'Success Stories',
      suffix: '+',
    },
    {
      icon: Users,
      value: 100,
      label: 'Expert Coaches',
      suffix: '+',
    },
  ];

const HeroSection = () => {
  return (
    <section id="home" className="relative w-full bg-card overflow-hidden">
      <div className="relative h-[80vh] min-h-[600px]">
        <PanditaSphere />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl font-headline font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Unlock Your Potential. <span className="text-primary">Transform Your World.</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/80">
              We are a purpose-driven learning and transformation partner, dedicated to equipping people and organizations with the tools to thrive in an ever-evolving world.
            </p>
            <div className="mt-10">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <a href="#services">
                  Explore Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8">
                {stats.map((stat) => (
                    <div key={stat.label} className="flex items-center justify-center gap-4 text-center">
                        <stat.icon className="w-10 h-10 text-primary" />
                        <div>
                            <p className="text-3xl font-bold text-foreground">
                                <AnimatedCounter from={0} to={stat.value} />
                                {stat.suffix}
                            </p>
                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
