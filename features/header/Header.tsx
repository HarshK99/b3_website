import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { Stack } from '@/components/ui/stack';
import { Button } from '@/components/ui/button';
import { headerData } from './headerData';

export const Header = () => {
  return (
    <header className="bg-surface shadow-sm border-b border-border sticky top-0 z-50">
      <Container>
        <Stack direction="horizontal" spacing="lg" className="justify-between items-center py-4">
          <Link href={headerData.logo.href} className="flex items-center space-x-2">
            {headerData.logo.image && (
              <Image
                src={headerData.logo.image}
                alt={headerData.logo.text}
                width={40}
                height={40}
                className="h-10 w-auto"
              />
            )}
            <span className="text-xl font-bold text-foreground">{headerData.logo.text}</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            {headerData.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-text-secondary hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button as="a" href={headerData.cta.href}>
            {headerData.cta.text}
          </Button>
        </Stack>
      </Container>
    </header>
  );
};