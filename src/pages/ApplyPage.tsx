import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle } from 'lucide-react';

export default function ApplyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { packages, addApplication } = useApp();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    passportNumber: '',
    address: '',
    packageId: id || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.email || !form.passportNumber || !form.address || !form.packageId) {
      toast({ title: 'Please fill all required fields', variant: 'destructive' });
      return;
    }
    addApplication(form);
    setSubmitted(true);
    toast({ title: 'Application Submitted!', description: 'We will contact you shortly.' });
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-background">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-secondary" />
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Application Submitted!</h1>
          <p className="text-muted-foreground mb-6">Thank you for your application. Our team will review it and contact you within 24 hours.</p>
          <Button variant="gold" onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="green-gradient text-primary-foreground py-16">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Apply for Hajj Package</h1>
          <p className="text-primary-foreground/70">Fill in your details to begin your sacred journey</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container max-w-2xl">
          <form onSubmit={handleSubmit} className="bg-card border rounded-lg p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input id="fullName" placeholder="Enter your full name" value={form.fullName}
                  onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input id="phone" placeholder="+966 XXX XXX XXXX" value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" type="email" placeholder="your@email.com" value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="passport">Passport Number *</Label>
                <Input id="passport" placeholder="Passport number" value={form.passportNumber}
                  onChange={e => setForm(f => ({ ...f, passportNumber: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="package">Select Package *</Label>
                <Select value={form.packageId} onValueChange={v => setForm(f => ({ ...f, packageId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Choose a package" /></SelectTrigger>
                  <SelectContent>
                    {packages.map(p => (
                      <SelectItem key={p.id} value={p.id}>{p.name} - ${p.price.toLocaleString()}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea id="address" placeholder="Your full address" value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="passportCopy">Passport Copy (Upload)</Label>
              <Input id="passportCopy" type="file" accept="image/*,.pdf" className="cursor-pointer" />
              <p className="text-xs text-muted-foreground">Accepted: JPG, PNG, PDF (Max 5MB)</p>
            </div>

            <Button type="submit" variant="gold" size="lg" className="w-full">Submit Application</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
