import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../ui/badge';

type JobOpening = {
  title: string;
  content: string;
  location: string;
  type: string;
};

const openings: JobOpening[] = [
  {
    title: 'Lead Transformation Coach',
    content: 'Responsible for leading and managing a team of coaches to deliver high-quality transformation programs to clients. This role requires a deep understanding of leadership, coaching, personal growth, and client management.',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Strategic Content Developer',
    content: 'This role involves creating and developing strategic content for our publishing division. The ideal candidate will have a passion for writing, thought leadership, and curriculum design.',
    location: 'New York, NY',
    type: 'Full-time',
  },
  {
    title: 'Community Impact Manager',
    content: 'This position is focused on building and nurturing partnerships, organizing events, and managing community engagement programs to maximize our social impact.',
    location: 'San Francisco, CA',
    type: 'Contract',
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="container mx-auto px-4 py-16 sm:py-24" style={{ perspective: '1000px' }}>
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Join Our Team</h2>
        <p className="mt-4 text-lg leading-8 text-foreground/80">
          Be part of a purpose-driven team dedicated to unlocking human potential. We're looking for passionate individuals to help us shape the future of learning and transformation.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {openings.map((opening) => (
          <Card key={opening.title} className="flex flex-col transition-transform duration-300 ease-in-out hover:transform hover:[transform:rotateX(10deg)_rotateY(-5deg)_translateZ(20px)] hover:shadow-2xl">
            <CardHeader>
              <CardTitle>{opening.title}</CardTitle>
              <div className="flex gap-2 pt-2">
                <Badge variant="secondary">{opening.location}</Badge>
                <Badge variant="secondary">{opening.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{opening.content.substring(0, 150)}...</CardDescription>
            </CardContent>
            <CardFooter>
              <Button variant="default" className="w-full bg-primary hover:bg-primary/90">
                Apply Now <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
