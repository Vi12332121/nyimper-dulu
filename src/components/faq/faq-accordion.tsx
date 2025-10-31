
'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface FaqItem {
    question: string;
    answer: string;
}

interface FaqAccordionProps {
    items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
    return (
        <div className="space-y-4 text-left">
            <Accordion type="single" collapsible defaultValue="item-0">
                {items.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className="group rounded-lg bg-white dark:bg-gray-900 p-4 border-b-0">
                        <AccordionTrigger className="flex cursor-pointer list-none items-center justify-between hover:no-underline">
                             <h3 className="font-display font-bold text-neutral-text dark:text-white">{item.question}</h3>
                        </AccordionTrigger>
                        <AccordionContent className="font-body mt-3 text-neutral-subtle dark:text-gray-400">
                           {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}
