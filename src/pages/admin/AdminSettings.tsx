import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';

export default function AdminSettings() {
  const { settings, updateSettings } = useApp();
  const { toast } = useToast();
  const [form, setForm] = useState(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    toast({ title: 'Settings updated!' });
  };

  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-xl font-semibold text-foreground mb-6">Website Settings</h2>

      <form onSubmit={handleSubmit} className="bg-card border rounded-lg p-6 space-y-6">
        <div className="space-y-4">
          <h3 className="font-display font-semibold text-foreground border-b pb-2">General</h3>
          <div className="space-y-2">
            <Label>Agency Name</Label>
            <Input value={form.agencyName} onChange={e => setForm(f => ({ ...f, agencyName: e.target.value }))} />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-semibold text-foreground border-b pb-2">Contact</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Address</Label>
            <Input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
          </div>
          <div className="space-y-2">
            <Label>Google Map Embed URL</Label>
            <Textarea value={form.mapEmbed} onChange={e => setForm(f => ({ ...f, mapEmbed: e.target.value }))} rows={2} />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display font-semibold text-foreground border-b pb-2">Social Media</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Facebook</Label>
              <Input value={form.socialLinks.facebook}
                onChange={e => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, facebook: e.target.value } }))} />
            </div>
            <div className="space-y-2">
              <Label>Twitter</Label>
              <Input value={form.socialLinks.twitter}
                onChange={e => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, twitter: e.target.value } }))} />
            </div>
            <div className="space-y-2">
              <Label>Instagram</Label>
              <Input value={form.socialLinks.instagram}
                onChange={e => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, instagram: e.target.value } }))} />
            </div>
            <div className="space-y-2">
              <Label>YouTube</Label>
              <Input value={form.socialLinks.youtube}
                onChange={e => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, youtube: e.target.value } }))} />
            </div>
          </div>
        </div>

        <Button type="submit" variant="gold" size="lg" className="w-full">Save Settings</Button>
      </form>
    </div>
  );
}
