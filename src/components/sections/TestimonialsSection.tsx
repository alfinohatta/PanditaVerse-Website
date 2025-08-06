import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "The Pandita Institute didn't just train us; they transformed how we think about leadership. The impact on our team's performance was immediate and profound.",
    name: 'Jane Doe',
    title: 'CEO, Innovate Corp',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'woman portrait',
  },
  {
    quote: 'Working with our coach was a game-changer. I gained clarity on my goals and the confidence to pursue them fearlessly. Truly a breakthrough experience.',
    name: 'John Smith',
    title: 'Founder, Quantum Growth',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'man portrait professional',
  },
  {
    quote: "The strategic consulting provided the roadmap we desperately needed. Their insights into our culture and processes were invaluable for our long-term success.",
    name: 'Emily White',
    title: 'COO, Synergy Solutions',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'professional woman',
  },
  {
    quote: "Their publishing guidance helped us articulate our core message and share our expertise with the world. We couldn't have done it without them.",
    name: 'Michael Brown',
    title: 'Director, Future Leaders Foundation',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'professional man',
  },
];

export default function TestimonialsSection({ id }: { id: string }) {
  return (
    <section id={id} className="bg-card py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Voices of Transformation</h2>
          <p className="mt-4 text-lg leading-8 text-foreground/80">
            Hear from leaders and organizations who have partnered with us on their journey of growth.
          </p>
        </div>
        <Carousel
          opts={{ align: 'start', loop: true }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center h-full">
                      <p className="flex-grow text-muted-foreground italic">"{testimonial.quote}"</p>
                      <div className="mt-6 flex items-center">
                        <Avatar>
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="ml-4 text-left">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
