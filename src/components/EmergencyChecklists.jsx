import React, { useState } from 'react';
import { CheckCircle, Circle, Clock, Star, Lock } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const checklists = {
  free: [
    {
      id: 1,
      title: "Police Encounter Checklist",
      category: "Civil Rights",
      estimatedTime: "2-5 minutes",
      steps: [
        "Stay calm and keep your hands visible",
        "Do not resist, even if you believe the stop is unfair",
        "You have the right to remain silent beyond providing basic identification",
        "Ask 'Am I free to leave?' If yes, calmly walk away",
        "If arrested, clearly state 'I want to speak to a lawyer'",
        "Remember details of the encounter for later reporting"
      ]
    },
    {
      id: 2,
      title: "Basic Rights Violation Report",
      category: "General",
      estimatedTime: "10-15 minutes", 
      steps: [
        "Document the incident immediately with date, time, location",
        "Take photos/videos if safe to do so",
        "Collect witness contact information",
        "Seek medical attention if needed and keep records",
        "Contact relevant legal aid organization",
        "File official complaint with appropriate authority"
      ]
    }
  ],
  premium: [
    {
      id: 3,
      title: "Eviction Notice Response",
      category: "Housing",
      estimatedTime: "30-60 minutes",
      premium: true,
      steps: [
        "Read the notice carefully and note all deadlines",
        "Check if notice follows proper legal format for your state",
        "Gather all lease documents and payment records",
        "Calculate any owed amounts and payment history",
        "Contact tenant rights organization immediately",
        "Determine if you want to fight the eviction or negotiate",
        "Prepare for court if necessary",
        "Look into emergency rental assistance programs"
      ]
    },
    {
      id: 4,
      title: "Workplace Rights Violation",
      category: "Employment",
      estimatedTime: "20-30 minutes",
      premium: true,
      steps: [
        "Document the violation with specific dates and details",
        "Review your employee handbook and contract",
        "Save all relevant emails, texts, and documents",
        "Check if you're in an at-will employment state",
        "Contact HR if appropriate and document the conversation",
        "File complaint with relevant agency (EEOC, DOL, etc.)",
        "Consider contacting an employment attorney",
        "Keep records of any retaliation"
      ]
    }
  ]
};

function EmergencyChecklists() {
  const [selectedChecklist, setSelectedChecklist] = useState(null);
  const [completedSteps, setCompletedSteps] = useState({});
  const [paidPremium, setPaidPremium] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePremiumAccess = async () => {
    try {
      await createSession();
      setPaidPremium(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const allChecklists = [...checklists.free, ...(paidPremium ? checklists.premium : [])];

  const toggleStep = (checklistId, stepIndex) => {
    const key = `${checklistId}-${stepIndex}`;
    setCompletedSteps(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const getCompletionRate = (checklistId, steps) => {
    const completed = steps.filter((_, index) => completedSteps[`${checklistId}-${index}`]).length;
    return Math.round((completed / steps.length) * 100);
  };

  if (selectedChecklist) {
    const completionRate = getCompletionRate(selectedChecklist.id, selectedChecklist.steps);
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setSelectedChecklist(null)}
            className="text-primary hover:text-blue-400 font-medium"
          >
            ← Back to Checklists
          </button>
          <div className="text-textSecondary text-sm">
            {completionRate}% Complete
          </div>
        </div>

        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-textPrimary mb-2">{selectedChecklist.title}</h2>
              <div className="flex items-center space-x-4 text-sm text-textSecondary">
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{selectedChecklist.estimatedTime}</span>
                </span>
                <span className="px-2 py-1 bg-accent/20 text-accent rounded-md">
                  {selectedChecklist.category}
                </span>
              </div>
            </div>
            {selectedChecklist.premium && (
              <Star className="w-5 h-5 text-primary" />
            )}
          </div>

          <div className="space-y-3">
            {selectedChecklist.steps.map((step, index) => {
              const isCompleted = completedSteps[`${selectedChecklist.id}-${index}`];
              return (
                <div 
                  key={index}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-700/50 transition-colors cursor-pointer"
                  onClick={() => toggleStep(selectedChecklist.id, index)}
                >
                  <button className="mt-0.5">
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-accent" />
                    ) : (
                      <Circle className="w-5 h-5 text-textSecondary" />
                    )}
                  </button>
                  <span className={`flex-1 ${isCompleted ? 'line-through text-textSecondary' : 'text-textPrimary'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Emergency Checklists</h2>
        <p className="text-textSecondary">Step-by-step guides for handling legal emergencies and rights violations.</p>
      </div>

      {/* Premium Access Card */}
      {!paidPremium && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-textPrimary">Advanced Emergency Checklists</h3>
              </div>
              <p className="text-textSecondary mb-4">
                Access detailed checklists for eviction response, workplace violations, and more complex legal situations.
              </p>
              <button 
                onClick={handlePremiumAccess}
                className="btn-primary"
              >
                Unlock for $0.50
              </button>
            </div>
            <Lock className="w-8 h-8 text-primary/60" />
          </div>
        </div>
      )}

      {/* Checklists Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {allChecklists.map((checklist) => {
          const completionRate = getCompletionRate(checklist.id, checklist.steps);
          return (
            <div 
              key={checklist.id}
              className="card-interactive"
              onClick={() => setSelectedChecklist(checklist)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-textPrimary">{checklist.title}</h3>
                    {checklist.premium && (
                      <Star className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-textSecondary mb-2">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{checklist.estimatedTime}</span>
                    </span>
                    <span className="px-2 py-1 bg-accent/20 text-accent rounded-md">
                      {checklist.category}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">
                  {checklist.steps.length} steps
                </span>
                {completionRate > 0 && (
                  <span className="text-sm text-accent font-medium">
                    {completionRate}% complete
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EmergencyChecklists;