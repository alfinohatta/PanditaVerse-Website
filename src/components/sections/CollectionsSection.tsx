import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const collections = [
  {
    title: 'Leadership Elevation Series',
    description: 'Cultivate visionary leaders.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'leadership meeting',
    tag: 'Training',
  },
  {
    title: 'High-Performance Culture Kit',
    description: 'Build a thriving organizational ecosystem.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'team collaboration',
    tag: 'Consulting',
  },
  {
    title: 'Strategic Agility Playbook',
    description: 'Navigate change with confidence.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'business strategy',
    tag: 'Consulting',
  },
  {
    title: 'The Breakthrough Coaching Journal',
    description: 'Unlock personal and professional clarity.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'personal development',
    tag: 'Coaching',
  },
  {
    title: 'Wisdom That Works Publishing Guide',
    description: 'Amplify your voice and expertise.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'writing publishing',
    tag: 'Publishing',
  },
  {
    title: 'Impactful Communicator Toolkit',
    description: 'Master the art of influential messaging.',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'public speaking',
    tag: 'Training',
  },
];

export default function CollectionsSection({ id }: { id: string }) {
  return (
    <section id={id} className="bg-card py-16 sm:py-24" style={{ perspective: '1000px' }}>
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Our Collections</h2>
          <p className="mt-4 text-lg leading-8 text-foreground/80">
            Explore our curated collections of programs, toolkits, and resources designed for lasting impact.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((item) => (
            <Card key={item.title} className="overflow-hidden transition-transform duration-300 ease-in-out hover:transform hover:[transform:rotateX(10deg)_rotateY(-5deg)_translateZ(20px)] hover:shadow-2xl">
              <CardHeader className="p-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                  data-ai-hint={item.aiHint}
                />
              </CardHeader>
              <CardContent className="p-6">
                <Badge variant="default" className="mb-2 bg-primary hover:bg-primary/90">{item.tag}</Badge>
                <CardTitle className="text-xl font-headline">{item.title}</CardTitle>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
