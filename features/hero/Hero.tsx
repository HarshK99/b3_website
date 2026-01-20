import { Container } from '@/components/ui/container';
import { Stack } from '@/components/ui/stack';
import { Button } from '@/components/ui/button';
import { heroData } from './heroData';

export const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-background to-surface py-20">
      <Container>
        <Stack spacing="lg" className="text-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              {heroData.title}
            </h1>
            <h2 className="text-xl md:text-2xl text-text-secondary mb-6">
              {heroData.subtitle}
            </h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto mb-8">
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
                <div className="text-3xl font-bold text-accent">{stat.value}</div>
                <div className="text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </Stack>
      </Container>
    </section>
  );
};