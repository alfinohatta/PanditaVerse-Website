import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock } from 'lucide-react';

const events = [
  {
    title: 'Webinar: The Future of Purpose-Driven Leadership',
    date: 'October 15, 2024',
    time: '2:00 PM EST',
    description: 'Join us for an inspiring session on how to lead with purpose and drive meaningful change in your organization.',
  },
  {
    title: 'Workshop: Strategic Storytelling for Impact',
    date: 'November 5, 2024',
    time: '10:00 AM PST',
    description: 'Learn how to craft and deliver powerful narratives that inspire action and build connection.',
  },
  {
    title: 'Virtual Summit: The Transformation Mindset',
    date: 'December 1-3, 2024',
    time: 'All Day',
    description: 'A 3-day immersive experience focused on equipping you with the tools to thrive in a changing world.',
  },
];

export default function EventsSection({ id }: { id: string }) {
  return (
    <section id={id} className="bg-card py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Upcoming Events</h2>
          <p className="mt-4 text-lg leading-8 text-foreground/80">
            Connect with us at our upcoming webinars, workshops, and summits.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground pt-2 gap-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Register Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
