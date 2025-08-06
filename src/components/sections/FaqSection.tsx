import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    title: 'Who is The Pandita Institute for?',
    content: 'The Pandita Institute is for individuals, organizations, leaders, and entrepreneurs who are committed to growth and transformation. We cater to anyone looking to unlock their potential.'
  },
  {
    title: 'How are your programs tailored?',
    content: 'Our programs are highly customized. We conduct a thorough needs assessment to develop bespoke solutions with flexible delivery options to meet your specific goals.'
  },
  {
    title: 'What makes your coaching approach unique?',
    content: 'Our coaching approach is holistic and transformational. We focus on developing the right mindset, skillset, and toolset to create sustainable and meaningful change.'
  },
  {
    title: 'Can you help us with our internal publishing needs?',
    content: 'Absolutely. We assist with developing thought leadership, creating compelling content, amplifying internal knowledge, and improving internal communications.'
  },
  {
    title: 'What is the first step to engaging with The Pandita Institute?',
    content: 'The first step is to schedule a complimentary consultation. This initial discussion allows us to understand your needs and explore how we can best partner with you.'
  },
];

export default function FaqSection({ id }: { id: string }) {
  return (
    <section id={id} className="container mx-auto px-4 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">Frequently Asked Questions</h2>
        <p className="mt-4 text-lg leading-8 text-foreground/80">
          Have questions? We have answers. Explore common inquiries about our work and approach.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left font-semibold">{faq.title}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
