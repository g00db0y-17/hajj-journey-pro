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
  const { packages, formFields, addApplication } = useApp();
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [selectedPackage, setSelectedPackage] = useState(id || '');

  const sortedFields = [...formFields].sort((a, b) => a.order - b.order);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check required fields
    for (const field of sortedFields) {
      if (field.required && !formData[field.id] && field.type !== 'file') {
        toast({ title: `Please fill ${field.label}`, variant: 'destructive' });
        return;
      }
    }
    if (!selectedPackage) {
      toast({ title: 'Please select a package', variant: 'destructive' });
      return;
    }
    addApplication({ packageId: selectedPackage, data: { ...formData, selectedPackage } });
    setSubmitted(true);
    toast({ title: 'Application Submitted!', description: 'We will contact you shortly.' });
  };

  const updateField = (fieldId: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldId]: value }));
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

  // Group fields: pair halfWidth fields together
  const renderFields = () => {
    const elements: React.ReactNode[] = [];
    let i = 0;
    while (i < sortedFields.length) {
      const field = sortedFields[i];
      const nextField = sortedFields[i + 1];

      if (field.halfWidth && nextField?.halfWidth) {
        elements.push(
          <div key={`pair-${field.id}`} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {renderSingleField(field)}
            {renderSingleField(nextField)}
          </div>
        );
        i += 2;
      } else {
        elements.push(<div key={field.id}>{renderSingleField(field)}</div>);
        i += 1;
      }
    }
    return elements;
  };

  const renderSingleField = (field: typeof sortedFields[0]) => {
    const labelEl = (
      <Label htmlFor={field.id}>{field.label} {field.required && '*'}</Label>
    );

    switch (field.type) {
      case 'textarea':
        return (
          <div className="space-y-2">
            {labelEl}
            <Textarea id={field.id} placeholder={field.placeholder} value={formData[field.id] || ''}
              onChange={e => updateField(field.id, e.target.value)} />
          </div>
        );
      case 'file':
        return (
          <div className="space-y-2">
            {labelEl}
            <Input id={field.id} type="file" accept="image/*,.pdf" className="cursor-pointer"
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) {
                  if (file.size > 5 * 1024 * 1024) {
                    toast({ title: 'File too large (max 5MB)', variant: 'destructive' });
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => updateField(field.id, reader.result as string);
                  reader.readAsDataURL(file);
                }
              }}
            />
            {formData[field.id] && (
              <img src={formData[field.id]} alt="Preview" className="w-20 h-20 object-cover rounded border" />
            )}
            <p className="text-xs text-muted-foreground">Accepted: JPG, PNG, PDF (Max 5MB)</p>
          </div>
        );
      case 'select':
        return (
          <div className="space-y-2">
            {labelEl}
            <Select value={formData[field.id] || ''} onValueChange={v => updateField(field.id, v)}>
              <SelectTrigger><SelectValue placeholder={field.placeholder || 'Select...'} /></SelectTrigger>
              <SelectContent>
                {(field.options || []).map(opt => (
                  <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
      default:
        return (
          <div className="space-y-2">
            {labelEl}
            <Input id={field.id} type={field.type} placeholder={field.placeholder}
              value={formData[field.id] || ''}
              onChange={e => updateField(field.id, e.target.value)} />
          </div>
        );
    }
  };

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
            {renderFields()}

            {/* Package select - always present */}
            <div className="space-y-2">
              <Label htmlFor="package">Select Package *</Label>
              <Select value={selectedPackage} onValueChange={setSelectedPackage}>
                <SelectTrigger><SelectValue placeholder="Choose a package" /></SelectTrigger>
                <SelectContent>
                  {packages.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.name} - ${p.price.toLocaleString()}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" variant="gold" size="lg" className="w-full">Submit Application</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
