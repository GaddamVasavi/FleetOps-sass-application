import React from 'react';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';

export interface Step {
  title: string;
  subtitle?: string;
  date?: string;
  completed: boolean;
  current?: boolean;
}

interface TimelineStepperProps {
  steps: Step[];
}

export const TimelineStepper: React.FC<TimelineStepperProps> = ({ steps }) => {
  return (
    <div className="space-y-4">
      {steps.map((step, idx) => (
        <div key={idx} className="flex items-start gap-3 relative">
          {idx < steps.length - 1 && (
            <div
              className={clsx(
                'absolute left-3 top-6 bottom-0 w-0.5 -ml-px',
                step.completed ? 'bg-blue-600' : 'bg-slate-200'
              )}
            />
          )}
          <div
            className={clsx(
              'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 z-10',
              step.completed
                ? 'bg-blue-600 text-white'
                : step.current
                ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500'
                : 'bg-slate-100 text-slate-400'
            )}
          >
            {step.completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
          </div>
          <div className="flex-1 pt-0.5">
            <div className="flex items-center justify-between">
              <h5 className="font-semibold text-xs text-slate-800">{step.title}</h5>
              {step.date && <span className="text-[10px] text-slate-400">{step.date}</span>}
            </div>
            {step.subtitle && <p className="text-xs text-slate-500 mt-0.5">{step.subtitle}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};
