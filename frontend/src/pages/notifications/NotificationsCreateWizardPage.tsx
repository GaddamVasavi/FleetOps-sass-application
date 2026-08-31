import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TimelineStepper, Step } from '../../components/ui/TimelineStepper';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const NotificationsCreateWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    category: 'GENERAL',
    description: '',
    notes: '',
  });

  const steps: Step[] = [
    { title: 'Basic Details', subtitle: 'Name & Reference Code', completed: currentStep > 1, current: currentStep === 1 },
    { title: 'Configuration', subtitle: 'Operational Policies', completed: currentStep > 2, current: currentStep === 2 },
    { title: 'Review & Submit', subtitle: 'Confirm Specifications', completed: currentStep > 3, current: currentStep === 3 },
  ];

  const handleNext = () => setCurrentStep((s) => Math.min(3, s + 1));
  const handleBack = () => setCurrentStep((s) => Math.max(1, s - 1));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/notifications');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Provision New Notification</h1>
          <p className="text-xs text-slate-500">Multi-step provisioning wizard with schema validation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Provisioning Steps">
          <TimelineStepper steps={steps} />
        </Card>

        <Card title={`Step ${currentStep}: ${steps[currentStep - 1].title}`} className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            {currentStep === 1 && (
              <div className="space-y-4">
                <Input
                  label="Notification Name"
                  placeholder="e.g. Standard Notification"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Identifier / Code"
                  placeholder="e.g. NOT-100"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  required
                />
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Operational Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option value="GENERAL">General Logistics</option>
                    <option value="EXPRESS">Express Priority</option>
                    <option value="COLD_CHAIN">Refrigerated / Cold-Chain</option>
                    <option value="HAZMAT">Hazardous Materials</option>
                  </select>
                </div>
                <Input
                  label="Operational Notes"
                  placeholder="Special instructions or constraints..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                />
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                <h4 className="font-bold text-slate-800 text-sm mb-2">Review Notification Summary</h4>
                <p><span className="font-semibold text-slate-600">Name:</span> {formData.name || 'Not provided'}</p>
                <p><span className="font-semibold text-slate-600">Code:</span> {formData.code || 'Not provided'}</p>
                <p><span className="font-semibold text-slate-600">Category:</span> {formData.category}</p>
                <p><span className="font-semibold text-slate-600">Notes:</span> {formData.notes || 'None'}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <Button type="button" variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                Previous
              </Button>
              {currentStep < 3 ? (
                <Button type="button" onClick={handleNext} rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Continue
                </Button>
              ) : (
                <Button type="submit" variant="primary" leftIcon={<CheckCircle2 className="w-4 h-4" />}>
                  Complete &amp; Deploy
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};
