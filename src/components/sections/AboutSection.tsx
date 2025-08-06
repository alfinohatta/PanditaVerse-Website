import { BrainCircuit, Wrench, GraduationCap } from 'lucide-react';
import Image from 'next/image';

const principles = [
  {
    icon: BrainCircuit,
    title: 'Mindset',
    description: 'Cultivating a growth-oriented and resilient mindset to navigate challenges and embrace opportunities.',
  },
  {
    icon: GraduationCap,
    title: 'Skillset',
    description: 'Equipping you with practical, cutting-edge skills to excel in your personal and professional life.',
  },
  {
    icon: Wrench,
    title: 'Toolset',
    description: 'Providing the right tools and frameworks to implement strategies effectively and drive tangible results.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 relative z-10 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
            About Pandita Institute
          </h2>
          <p className="mt-6 text-lg leading-8 text-foreground/80">
            We are dedicated to unlocking the potential for greatness through a holistic approach that integrates training, coaching, consulting, and publishing. We are a purpose-driven learning and transformation partner, dedicated to equipping people and organizations with what they need to thrive.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          <div className="rounded-lg overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105">
            <Image
              src="https://placehold.co/800x900.png"
              alt="Team collaborating"
              width={800}
              height={900}
              className="w-full h-full object-cover"
              data-ai-hint="modern office collaboration"
            />
          </div>
          <div className="space-y-8">
            {principles.map((principle) => (
              <div key={principle.title} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary text-primary-foreground rounded-full p-3">
                    <principle.icon className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-headline font-semibold">{principle.title}</h3>
                  <p className="mt-1 text-muted-foreground">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
