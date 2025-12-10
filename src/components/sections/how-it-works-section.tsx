import { UserPlus, FilePlus2, Send } from 'lucide-react';
import { ScrollReveal } from '../scroll-reveal';

const steps = [
  {
    icon: <UserPlus className="h-10 w-10" />,
    title: 'Create Your Family Space',
    description: 'Sign up in seconds and invite your family members to join your private space.',
  },
  {
    icon: <FilePlus2 className="h-10 w-10" />,
    title: 'Add Details & Documents',
    description: 'Easily add birthdays, sizes, IDs, health records, and more.',
  },
  {
    icon: <Send className="h-10 w-10" />,
    title: 'Let Kutum Nudge You',
    description: 'Our smart AI keeps everyone on track with gentle, timely reminders.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-8 md:py-12 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Get started in 3 simple steps
          </h2>
        </ScrollReveal>
        <div className="relative">
          <div className="absolute left-1/2 top-10 h-full w-0.5 bg-border/40 hidden md:block"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 200}>
                <div className="text-center flex flex-col items-center">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 rounded-full bg-card text-primary flex items-center justify-center shadow-lg">
                      {step.icon}
                    </div>
                    <div className="absolute -top-3 -right-3 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-lg font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mt-4 text-white">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
