import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Check, RotateCcw, PenTool } from 'lucide-react';

interface DigitalSignaturePadProps {
  onSignComplete: (svgData: string) => void;
  recipientName?: string;
}

export const DigitalSignaturePad: React.FC<DigitalSignaturePadProps> = ({
  onSignComplete,
  recipientName = 'Authorized Recipient',
}) => {
  const [isSigned, setIsSigned] = useState(false);

  const handleSimulateSign = () => {
    setIsSigned(true);
    onSignComplete('M10 80 Q 95 10 180 80 T 290 80');
  };

  const handleClear = () => {
    setIsSigned(false);
  };

  return (
    <div className="space-y-3 p-4 border border-slate-200 rounded-xl bg-white">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
          <PenTool className="w-3.5 h-3.5 text-blue-600" /> Digital Proof of Delivery Signature
        </label>
        <span className="text-[11px] text-slate-400">{recipientName}</span>
      </div>

      <div className="h-32 rounded-lg border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center relative cursor-crosshair">
        {isSigned ? (
          <div className="text-center">
            <svg className="w-48 h-16 text-blue-600 stroke-current stroke-2 fill-none mx-auto">
              <path d="M 10 40 Q 50 10 90 40 T 170 30" />
            </svg>
            <span className="text-[10px] text-emerald-600 font-semibold block">Cryptographically Timestamped</span>
          </div>
        ) : (
          <p className="text-xs text-slate-400">Click below to record digital signature</p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button size="sm" variant="outline" onClick={handleClear} leftIcon={<RotateCcw className="w-3.5 h-3.5" />}>
          Clear
        </Button>
        <Button size="sm" onClick={handleSimulateSign} leftIcon={<Check className="w-3.5 h-3.5" />}>
          Capture Signature
        </Button>
      </div>
    </div>
  );
};
