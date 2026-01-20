import { Container } from '@/components/ui/container';
import { TestimonialCard } from './TestimonialCard';
import { testimonialsData } from './testimonialsData';

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-surface-secondary">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">What Our Students Say</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Hear from our successful students about their learning experience and achievements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
};