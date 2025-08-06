import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, MessageSquare, Lightbulb, BookOpen, LucideIcon } from 'lucide-react';
import Image from 'next/image';

type Service = {
  value: string;
  title: string;
  icon: LucideIcon;
  image: string;
  aiHint: string;
  content: string;
};

const services: Service[] = [
  {
    value: 'training',
    title: 'Training',
    icon: Briefcase,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'corporate training',
    content: 'We design and deliver dynamic learning experiences, workshops, and seminars that equip individuals and teams with critical competencies for purposeful growth and sustained success.'
  },
  {
    value: 'coaching',
    title: 'Coaching',
    icon: MessageSquare,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'business coaching',
    content: 'Through personalized one-on-one and group coaching, we foster self-awareness, enhance clarity, and empower our clients to achieve significant performance breakthroughs.'
  },
  {
    value: 'consulting',
    title: 'Consulting',
    icon: Lightbulb,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'strategy meeting',
    content: 'Our strategic advisory services help organizations align their people, processes, and culture with their strategic objectives, ensuring sustainable, long-term success.'
  },
  {
    value: 'publishing',
    title: 'Publishing',
    icon: BookOpen,
    image: 'https://placehold.co/600x400.png',
    aiHint: 'author writing',
    content: 'We partner with experts and organizations to develop and publish thought leadership and content that amplifies knowledge and gives a platform to meaningful voices.'
  },
];

function ServiceContent({ service }: { service: Service }) {
  return (
     <Card className="border-none shadow-none mt-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
                 <CardHeader>
                    <CardTitle className="text-2xl font-headline flex items-center gap-2"><service.icon className="w-6 h-6 text-primary"/>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="text-lg leading-relaxed">{service.content}</CardDescription>
                </CardContent>
            </div>
            <div className="rounded-lg overflow-hidden">
                <Image 
                    src={service.image}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint={service.aiHint}
                />
            </div>
        </div>
    </Card>
  );
}

export default function ServicesTabs({ id }: { id: string }) {
  return (
    <section id={id} className="container mx-auto px-4 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Our Services</h2>
        <p className="mt-4 text-lg leading-8 text-foreground/80">
          A holistic approach to unlocking potential. Discover how we can partner with you.
        </p>
      </div>
      <Tabs defaultValue="training" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          {services.map((service) => (
            <TabsTrigger key={service.value} value={service.value} className="py-3 text-base">
              <service.icon className="w-5 h-5 mr-2" />
              {service.title}
            </TabsTrigger>
          ))}
        </TabsList>
        {services.map((service) => (
          <TabsContent key={service.value} value={service.value}>
            <ServiceContent service={service} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
