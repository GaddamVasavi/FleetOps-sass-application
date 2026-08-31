const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

const domains = [
  'fleets', 'vehicles', 'drivers', 'assignments', 'trips', 'routes', 'orders',
  'shipments', 'warehouses', 'inventory', 'fuel', 'maintenance', 'expenses',
  'billing', 'compliance', 'incidents', 'support', 'users', 'customers'
];

domains.forEach(d => {
  const cap = d.charAt(0).toUpperCase() + d.slice(1);
  const single = cap.endsWith('s') ? cap.slice(0, -1) : cap;

  // Form Modal Component
  write(`frontend/src/features/${d}/components/${single}FormModal.tsx`, `
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  code: z.string().min(2, 'Code is required'),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface ${single}FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: FormValues) => void;
  initialData?: Partial<FormValues>;
}

export const ${single}FormModal: React.FC<${single}FormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: initialData || {},
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">
            {initialData ? 'Edit ${single}' : 'Create New ${single}'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg">?</button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <Input
            label="Name / Identifier"
            placeholder="Enter ${single} title"
            error={errors.name?.message}
            {...register('name')}
          />
          <Input
            label="Reference Code"
            placeholder="e.g. ${single.toUpperCase().slice(0, 3)}-001"
            error={errors.code?.message}
            {...register('code')}
          />
          <Input
            label="Description / Notes"
            placeholder="Operational notes..."
            error={errors.description?.message}
            {...register('description')}
          />

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {initialData ? 'Save Changes' : 'Create ${single}'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
`);

  // Detail Drawer / Viewer Component
  write(`frontend/src/features/${d}/components/${single}DetailDrawer.tsx`, `
import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';

interface ${single}DetailDrawerProps {
  data: any;
  isOpen: boolean;
  onClose: () => void;
}

export const ${single}DetailDrawer: React.FC<${single}DetailDrawerProps> = ({
  data,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-96 bg-white shadow-2xl border-l border-slate-200 p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">{data.name || data.code || '${single}'}</h3>
            <p className="text-xs text-slate-400">ID: {data.id || 'N/A'}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">?</button>
        </div>

        <div className="space-y-3 py-4 text-sm">
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Status</span>
            <Badge variant="success">{data.status || 'ACTIVE'}</Badge>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Code</span>
            <span className="font-mono text-xs font-semibold text-slate-700">{data.code || 'N/A'}</span>
          </div>
          <div className="py-1">
            <span className="text-slate-500 block text-xs mb-1">Details</span>
            <p className="text-slate-700 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              {data.description || 'No additional notes provided.'}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex gap-2">
        <Button variant="outline" className="w-full" onClick={onClose}>Close</Button>
        <Button className="w-full">Edit</Button>
      </div>
    </div>
  );
};
`);
});

console.log('Deep frontend components generated.');
