import Link from 'next/link';
import { Card } from '@/components/ui';

export default function RegisterInfo() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="max-w-md p-8 text-center">
        <h1 className="text-xl font-extrabold">Invitation-only access</h1>
        <p className="my-3 text-sm text-muted">Dealer and staff accounts are created by a Sharma Auto administrator. To become a dealer, send us an inquiry.</p>
        <Link href="/contact" className="font-semibold text-steel underline">Contact sales</Link>
      </Card>
    </div>
  );
}
