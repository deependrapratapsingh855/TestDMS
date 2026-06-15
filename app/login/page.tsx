'use client';

import { useRouter } from 'next/navigation';
import { Boxes } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { useSessionStore } from '../../store/session-store';

export default function LoginPage() {
  const router = useRouter();
  const setToken = useSessionStore((state) => state.setToken);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Boxes className="h-5 w-5" />
          </div>
          <CardTitle>DMS Enterprise Login</CardTitle>
          <CardDescription>Access distributor, warehouse, billing, collections, and analytics operations.</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setToken('demo-token');
              router.push('/dashboard');
            }}
          >
            <Input defaultValue="admin@dms.local" type="email" aria-label="Email" />
            <Input defaultValue="Dms@123456" type="password" aria-label="Password" />
            <Input placeholder="MFA / OTP code when enabled" aria-label="MFA code" />
            <Button className="w-full" type="submit">
              Sign in
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
