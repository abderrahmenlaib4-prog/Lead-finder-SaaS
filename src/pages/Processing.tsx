import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Database, MailSearch, CheckCircle2 } from 'lucide-react';

const steps = [
  { text: "Searching businesses...", icon: Search },
  { text: "Analyzing data...", icon: Database },
  { text: "Finding contacts...", icon: MailSearch },
  { text: "Preparing results...", icon: CheckCircle2 },
];

export function Processing() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress bar animation
    const totalDuration = 4000; // 4 seconds total
    const intervalTime = 50;
    const steps = totalDuration / intervalTime;
    let currentStepCount = 0;

    const progressInterval = setInterval(() => {
      currentStepCount++;
      setProgress(Math.min((currentStepCount / steps) * 100, 100));
      
      if (currentStepCount >= steps) {
        clearInterval(progressInterval);
        navigate('/app/results');
      }
    }, intervalTime);

    // Text rotation animation
    const textIntervalTime = totalDuration / 4;
    const textInterval = setInterval(() => {
      setCurrentStep((prev) => (prev < 3 ? prev + 1 : prev));
    }, textIntervalTime);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center">
        <div className="relative w-24 h-24 mx-auto mb-8">
          <svg className="animate-spin w-full h-full text-slate-200" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-primary-600">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                {(() => {
                  const Icon = steps[currentStep].icon;
                  return <Icon className="w-8 h-8" />;
                })()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="h-8 mb-4 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 font-medium text-lg text-slate-900"
            >
              {steps[currentStep].text}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary-600 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 text-sm text-slate-500 font-medium">{Math.round(progress)}% Complete</p>
      </div>
    </div>
  );
}
