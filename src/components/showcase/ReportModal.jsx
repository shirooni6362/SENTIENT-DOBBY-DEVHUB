import { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';

export default function ReportModal({ project, isOpen, onClose }) {
  const [selectedReason, setSelectedReason] = useState('plagiarism');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const reportReasons = [
    { value: 'plagiarism', label: 'Plagiarism' },
    { value: 'inappropriate', label: 'Inappropriate/Offensive' },
    { value: 'recycling', label: 'Recycling' },
    { value: 'spam', label: 'Spam' },
  ];

  const handleSubmit = () => {
    // In a real app, this would send to backend
    console.log('Report submitted:', {
      projectId: project.id,
      reason: selectedReason,
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-slide-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-secondary-200">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-secondary-900">
              Report {project.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-secondary-500" />
          </button>
        </div>

        {submitted ? (
          /* Success State */
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
              Report Submitted
            </h3>
            <p className="text-sm text-secondary-600">
              Thank you for helping keep our community safe. We'll review this shortly.
            </p>
          </div>
        ) : (
          <>
            {/* Content */}
            <div className="p-6">
              <p className="text-sm text-secondary-600 mb-6 leading-relaxed">
                We highly discourage plagiarising someone else's work, recycling pre-existing projects, 
                or using inappropriate/offensive content. Being an open and transparent platform, we rely 
                on you to help combat such incidents and urge you to report them.
              </p>

              <h3 className="text-sm font-semibold text-secondary-900 mb-4">
                What do you wish to report?
              </h3>

              <div className="space-y-3">
                {reportReasons.map((reason) => (
                  <label
                    key={reason.value}
                    className="flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all hover:bg-secondary-50"
                    style={{
                      borderColor: selectedReason === reason.value ? '#FF5722' : '#E2E8F0',
                      backgroundColor: selectedReason === reason.value ? '#FFF5F3' : 'white',
                    }}
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={reason.value}
                      checked={selectedReason === reason.value}
                      onChange={(e) => setSelectedReason(e.target.value)}
                      className="w-5 h-5 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-secondary-900">
                      {reason.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end space-x-3 p-6 bg-secondary-50 rounded-b-2xl">
              <button
                onClick={onClose}
                className="px-6 py-2 text-sm font-medium text-secondary-700 hover:bg-secondary-200 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-6 py-2 text-sm font-medium text-white bg-primary hover:bg-primary-600 rounded-lg transition-colors"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}