import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LeafIcon } from '@/components/icons';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <LeafIcon className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold text-foreground">
            Habitual Harmony
          </h1>
        </div>
        <div className="space-x-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-2xl">
          <LeafIcon className="h-24 w-24 text-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4">
            Find your rhythm. Build your harmony.
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Habitual Harmony is your personal guide to building consistent,
            positive routines. Track your progress, celebrate your streaks, and
            transform your life, one small habit at a time.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Get Started for Free</Link>
          </Button>
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Habitual Harmony. All rights reserved.
      </footer>
    </div>
  );
}
