import Link from 'next/link';
import { LeafIcon } from '@/components/icons';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
            <LeafIcon className="h-8 w-8 text-primary" />
            <span>Habitual Harmony</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
