import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Container>
        <div className="max-w-md mx-auto text-center">
          <p className="text-8xl font-light text-muted-foreground/20">404</p>
          <h1 className="text-3xl font-light mt-4">Page not found</h1>
          <p className="text-muted-foreground mt-3">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
          <Link href="/">
            <Button className="mt-8">Return Home</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
