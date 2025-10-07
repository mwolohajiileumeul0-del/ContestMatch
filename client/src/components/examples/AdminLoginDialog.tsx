import { useState } from 'react';
import AdminLoginDialog from '../AdminLoginDialog';
import { Button } from '@/components/ui/button';

export default function AdminLoginDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open Admin Login</Button>
      <AdminLoginDialog 
        open={open} 
        onOpenChange={setOpen}
        onLoginSuccess={() => console.log('Login success')}
      />
    </div>
  );
}
