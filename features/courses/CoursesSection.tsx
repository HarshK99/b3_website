import { Container } from '@/components/ui/container';
import { CourseCard } from './CourseCard';
import { coursesData } from './coursesData';

export const CoursesSection = () => {
  return (
    <section className="py-20 bg-surface-secondary">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Courses</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Choose from our comprehensive range of courses designed to help you excel in your academic and professional journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Container>
    </section>
  );
};