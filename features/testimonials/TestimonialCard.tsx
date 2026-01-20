import { Testimonial } from './testimonialsData';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  return (
    <div className="bg-surface rounded-lg shadow-md p-6">
      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <span key={i} className="text-yellow-400">★</span>
        ))}
      </div>
      <p className="text-text-secondary mb-4 italic">"{testimonial.content}"</p>
      <div>
        <div className="font-semibold text-foreground">{testimonial.name}</div>
        <div className="text-sm text-text-tertiary">{testimonial.role}</div>
      </div>
    </div>
  );
};