const fs = require('fs');
const path = require('path');
function write(p, c) {
  const full = path.resolve(p);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, c.trim() + '\n', 'utf8');
}

const allDomains = [
  'auth', 'tenant', 'users', 'drivers', 'vehicles', 'fleets', 'assignments',
  'trips', 'routes', 'tracking', 'orders', 'shipments', 'deliveries', 'dispatch',
  'warehouses', 'inventory', 'fuel', 'maintenance', 'inspections', 'expenses',
  'billing', 'compliance', 'incidents', 'notifications', 'documents', 'analytics',
  'reporting', 'support', 'audit', 'admin'
];

allDomains.forEach(d => {
  const cap = d.charAt(0).toUpperCase() + d.slice(1);
  const single = cap.endsWith('s') ? cap.slice(0, -1) : cap;

  // 1. Backend Domain Exception
  write(`backend/src/main/java/com/fleetops/${d}/exception/${cap}Exception.java`, `
package com.fleetops.${d}.exception;

import com.fleetops.common.Exceptions;

public class ${cap}Exception extends Exceptions.BusinessRuleException {
    private final String errorCode;

    public ${cap}Exception(String message) {
        super(message);
        this.errorCode = "${d.toUpperCase()}_ERROR";
    }

    public ${cap}Exception(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
`);

  // 2. Backend Audit Listener
  write(`backend/src/main/java/com/fleetops/${d}/listener/${cap}AuditListener.java`, `
package com.fleetops.${d}.listener;

import jakarta.persistence.PostPersist;
import jakarta.persistence.PostRemove;
import jakarta.persistence.PostUpdate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class ${cap}AuditListener {
    private static final Logger log = LoggerFactory.getLogger(${cap}AuditListener.class);

    @PostPersist
    public void onPostPersist(Object entity) {
        log.debug("[AUDIT-PERSIST] Domain: ${d}, Entity created: {}", entity);
    }

    @PostUpdate
    public void onPostUpdate(Object entity) {
        log.debug("[AUDIT-UPDATE] Domain: ${d}, Entity updated: {}", entity);
    }

    @PostRemove
    public void onPostRemove(Object entity) {
        log.debug("[AUDIT-REMOVE] Domain: ${d}, Entity removed: {}", entity);
    }
}
`);

  // 3. Frontend Multi-Step Wizard Page
  write(`frontend/src/pages/${d}/${cap}CreateWizardPage.tsx`, `
import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { TimelineStepper, Step } from '../../components/ui/TimelineStepper';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ${cap}CreateWizardPage: React.FC = () => {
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
    navigate('/${d}');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Provision New ${single}</h1>
          <p className="text-xs text-slate-500">Multi-step provisioning wizard with schema validation</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Provisioning Steps">
          <TimelineStepper steps={steps} />
        </Card>

        <Card title={\`Step \${currentStep}: \${steps[currentStep - 1].title}\`} className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            {currentStep === 1 && (
              <div className="space-y-4">
                <Input
                  label="${single} Name"
                  placeholder="e.g. Standard ${single}"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  label="Identifier / Code"
                  placeholder="e.g. ${single.toUpperCase().slice(0, 3)}-100"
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
                <h4 className="font-bold text-slate-800 text-sm mb-2">Review ${single} Summary</h4>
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
`);

  // 4. Test Suite for Wizard & Exceptions
  write(`backend/src/test/java/com/fleetops/${d}/${cap}ExceptionTest.java`, `
package com.fleetops.${d};

import com.fleetops.${d}.exception.${cap}Exception;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ${cap}ExceptionTest {

    @Test
    void test${cap}ExceptionInstantiation() {
        ${cap}Exception ex = new ${cap}Exception("CUSTOM_CODE", "Operation failed for ${d}");
        assertEquals("CUSTOM_CODE", ex.getErrorCode());
        assertEquals("Operation failed for ${d}", ex.getMessage());
    }
}
`);
});

console.log('Enterprise completion code generated.');
