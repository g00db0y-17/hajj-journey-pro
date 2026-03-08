import { useState } from 'react';
import { Plus, Edit, Trash2, X, GripVertical, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';
import { FormField } from '@/data/types';

const fieldTypes = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'tel', label: 'Phone' },
  { value: 'number', label: 'Number' },
  { value: 'date', label: 'Date' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'file', label: 'File Upload' },
  { value: 'select', label: 'Dropdown Select' },
];

interface FieldForm {
  label: string;
  type: FormField['type'];
  placeholder: string;
  required: boolean;
  halfWidth: boolean;
  options: string;
}

const emptyForm: FieldForm = {
  label: '', type: 'text', placeholder: '', required: true, halfWidth: false, options: ''
};

export default function AdminFormFields() {
  const { formFields, addFormField, updateFormField, deleteFormField, setFormFields } = useApp();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<FieldForm>(emptyForm);

  const sortedFields = [...formFields].sort((a, b) => a.order - b.order);

  const openNew = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (field: FormField) => {
    setForm({
      label: field.label,
      type: field.type,
      placeholder: field.placeholder,
      required: field.required,
      halfWidth: field.halfWidth || false,
      options: (field.options || []).join('\n'),
    });
    setEditId(field.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.label) {
      toast({ title: 'Field label is required', variant: 'destructive' });
      return;
    }

    const fieldData = {
      label: form.label,
      type: form.type,
      placeholder: form.placeholder,
      required: form.required,
      halfWidth: form.halfWidth,
      options: form.type === 'select' ? form.options.split('\n').map(o => o.trim()).filter(Boolean) : undefined,
    };

    if (editId) {
      updateFormField(editId, fieldData);
      toast({ title: 'Field updated' });
    } else {
      addFormField(fieldData);
      toast({ title: 'Field added' });
    }
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    deleteFormField(id);
    toast({ title: 'Field deleted' });
  };

  const moveField = (id: string, direction: 'up' | 'down') => {
    const idx = sortedFields.findIndex(f => f.id === id);
    if (direction === 'up' && idx > 0) {
      const newFields = [...sortedFields];
      const prevOrder = newFields[idx - 1].order;
      newFields[idx - 1] = { ...newFields[idx - 1], order: newFields[idx].order };
      newFields[idx] = { ...newFields[idx], order: prevOrder };
      setFormFields(newFields);
    } else if (direction === 'down' && idx < sortedFields.length - 1) {
      const newFields = [...sortedFields];
      const nextOrder = newFields[idx + 1].order;
      newFields[idx + 1] = { ...newFields[idx + 1], order: newFields[idx].order };
      newFields[idx] = { ...newFields[idx], order: nextOrder };
      setFormFields(newFields);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">Application Form Fields</h2>
          <p className="text-sm text-muted-foreground mt-1">Add, edit, reorder or remove form fields. Package selection is always included.</p>
        </div>
        <Button variant="gold" onClick={openNew}><Plus className="h-4 w-4" /> Add Field</Button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card border rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold text-foreground">{editId ? 'Edit' : 'Add'} Field</h3>
              <button onClick={() => setShowForm(false)}><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Field Label *</Label>
                <Input value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
                  placeholder="e.g. Father's Name, NID Number" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Field Type</Label>
                  <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v as FormField['type'] }))}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {fieldTypes.map(t => (
                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Placeholder</Label>
                  <Input value={form.placeholder} onChange={e => setForm(f => ({ ...f, placeholder: e.target.value }))}
                    placeholder="Placeholder text" />
                </div>
              </div>

              {form.type === 'select' && (
                <div className="space-y-2">
                  <Label>Options (one per line)</Label>
                  <Textarea value={form.options} onChange={e => setForm(f => ({ ...f, options: e.target.value }))}
                    rows={4} placeholder="Option 1&#10;Option 2&#10;Option 3" />
                </div>
              )}

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Switch checked={form.required} onCheckedChange={v => setForm(f => ({ ...f, required: v }))} />
                  <Label>Required</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch checked={form.halfWidth} onCheckedChange={v => setForm(f => ({ ...f, halfWidth: v }))} />
                  <Label>Half Width</Label>
                </div>
              </div>

              <Button type="submit" variant="gold" className="w-full">{editId ? 'Update' : 'Add'} Field</Button>
            </form>
          </div>
        </div>
      )}

      {/* Fields List */}
      <div className="space-y-3">
        {sortedFields.map((field, idx) => (
          <div key={field.id} className="bg-card border rounded-lg p-4 flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <button onClick={() => moveField(field.id, 'up')} disabled={idx === 0}
                className="text-muted-foreground hover:text-foreground disabled:opacity-30">
                <ArrowUp className="h-4 w-4" />
              </button>
              <button onClick={() => moveField(field.id, 'down')} disabled={idx === sortedFields.length - 1}
                className="text-muted-foreground hover:text-foreground disabled:opacity-30">
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-foreground">{field.label}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">{field.type}</span>
                {field.required && <span className="text-xs px-2 py-0.5 rounded bg-secondary/20 text-secondary-foreground">Required</span>}
                {field.halfWidth && <span className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground">Half</span>}
              </div>
              {field.placeholder && <p className="text-xs text-muted-foreground mt-1">{field.placeholder}</p>}
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button variant="outline" size="sm" onClick={() => openEdit(field)}><Edit className="h-4 w-4" /></Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(field.id)}><Trash2 className="h-4 w-4" /></Button>
            </div>
          </div>
        ))}
      </div>

      {sortedFields.length === 0 && (
        <div className="bg-card border rounded-lg p-10 text-center">
          <p className="text-muted-foreground">No fields added yet. Click "Add Field" to create form fields.</p>
        </div>
      )}
    </div>
  );
}
