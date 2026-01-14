'use client';

import { useAppSelector } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {
  const { user } = useAppSelector((state) => state.auth);

  if (!user) {
    return null; // Or generic loading, though middleware prevents this access
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <CardDescription>Manage your account settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Name</p>
              <p className="text-lg">{user.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="text-lg">{user.email}</p>
            </div>
             <div>
              <p className="text-sm font-medium text-muted-foreground">Address</p>
              <p className="text-lg">{user.address || 'Not provided'}</p>
            </div>
             <div>
              <p className="text-sm font-medium text-muted-foreground">Role</p>
              <p className="text-lg capitalize">{user.role || 'Customer'}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full mt-4">Edit Profile</Button>
          
          {/* Debug Info */}
          <details className="mt-4 p-3 bg-muted rounded-lg">
            <summary className="cursor-pointer text-sm font-medium">Debug: Raw User Data</summary>
            <pre className="mt-2 text-xs overflow-auto">{JSON.stringify(user, null, 2)}</pre>
          </details>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
           <p className="text-muted-foreground">You have no recent activity.</p>
        </CardContent>
      </Card>
    </div>
  );
}
