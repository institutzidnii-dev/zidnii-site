import React from 'react';
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQItem = ({ question, answer, value }) => {
  return (
    <AccordionItem value={value} className="border-b border-primary/20 bg-card px-6 rounded-lg mb-2 shadow-sm data-[state=open]:border-primary transition-colors">
      <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-4">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
};

export default FAQItem;