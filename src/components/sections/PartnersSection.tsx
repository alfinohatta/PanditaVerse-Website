"use client";

import Image from 'next/image';

const partners = [
  { name: 'Innovate Corp', logo: 'https://placehold.co/158x48.png', hint: 'logo abstract' },
  { name: 'Future Leaders Foundation', logo: 'https://placehold.co/158x48.png', hint: 'logo geometric' },
  { name: 'Quantum Growth Ventures', logo: 'https://placehold.co/158x48.png', hint: 'logo minimal' },
  { name: 'Synergy Solutions', logo: 'https://placehold.co/158x48.png', hint: 'logo text' },
  { name: 'Global Impact Alliance', logo: 'https://placehold.co/158x48.png', hint: 'logo globe' },
  { name: 'Catalyst Co.', logo: 'https://placehold.co/158x48.png', hint: 'logo wordmark' },
];

export default function PartnersSection({ id }: { id: string }) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Trusted by Industry Leaders</h2>
            <p className="mt-4 text-lg leading-8 text-foreground/80">
                We're proud to partner with a diverse range of organizations dedicated to growth and excellence.
            </p>
        </div>
        <div className="relative flex overflow-x-hidden">
          <div className="py-6 flex animate-marquee whitespace-nowrap">
            {partners.concat(partners).map((partner, index) => (
              <div key={index} className="mx-8 flex-shrink-0">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={158}
                  height={48}
                  className="max-h-12 w-auto object-contain"
                  data-ai-hint={partner.hint}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
       <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
