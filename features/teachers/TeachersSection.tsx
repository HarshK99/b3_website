import { Container } from '@/components/ui/container';
import { TeacherCard } from './TeacherCard';
import { teachersData } from './teachersData';

export const TeachersSection = () => {
  return (
    <section className="py-20 bg-surface-secondary">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Expert Faculty</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Learn from experienced professionals and qualified educators dedicated to your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachersData.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
      </Container>
    </section>
  );
};