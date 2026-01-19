import { Container } from '@/components/ui/container';
import { Stack } from '@/components/ui/stack';
import { Button } from '@/components/ui/button';
import { heroData } from './heroData';

export const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <Container>
        <Stack spacing="lg" className="text-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
              {heroData.title}
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600 mb-6">
              {heroData.subtitle}
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
              {heroData.description}
            </p>
          </div>

          <Stack direction="horizontal" spacing="md" className="justify-center">
            <Button as="a" href={heroData.primaryCTA.href} size="lg">
              {heroData.primaryCTA.text}
            </Button>
            <Button variant="outline" as="a" href={heroData.secondaryCTA.href} size="lg">
              {heroData.secondaryCTA.text}
            </Button>
          </Stack>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {heroData.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </Stack>
      </Container>
    </section>
  );
};