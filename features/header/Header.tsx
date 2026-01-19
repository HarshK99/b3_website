import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Stack } from '@/components/ui/stack';
import { Button } from '@/components/ui/button';
import { headerData } from './headerData';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <Container>
        <Stack direction="horizontal" spacing="lg" className="justify-between items-center py-4">
          <Link href={headerData.logo.href} className="text-xl font-bold text-gray-900">
            {headerData.logo.text}
          </Link>

          <nav className="hidden md:flex space-x-8">
            {headerData.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors"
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