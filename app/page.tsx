
import { Hero } from '@/features/hero/Hero';
import { CoursesSection } from '@/features/courses/CoursesSection';
import { TeachersSection } from '@/features/teachers/TeachersSection';
import { TestimonialsSection } from '@/features/testimonials/TestimonialsSection';
import { GallerySection } from '@/features/gallery/GallerySection';

export default function Home() {
  return (
    <main>
      <Hero />
      <CoursesSection />
      <TeachersSection />
      <TestimonialsSection />
      <GallerySection />
    </main>
  );
}
