import React from 'react';
import { ArrowLeft, DollarSign, Users, Award } from 'lucide-react';
import ImpactProgressBar from './ImpactProgressBar';

const ImpactDashboard = ({ userDonations, onBack }) => {
  const totalDonated = userDonations.reduce((sum, donation) => sum + donation.amount, 0);
  const charitiesSupported = [...new Set(userDonations.map(d => d.charityId))].length;

  const impactExamples = [
    {
      title: "Clean Water Access",
      current: 150,
      target: 1000,
      unit: "people served",
      variant: "active"
    },
    {
      title: "Students Educated",
      current: 45,
      target: 100,
      unit: "students",
      variant: "active"
    },
    {
      title: "Trees Planted",
      current: 500,
      target: 500,
      unit: "trees",
      variant: "completed"
    }
  ];

  return (
    <div className="space-y-md">
      {/* Header */}
      <div className="flex items-center gap-md">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Your Impact Dashboard</h2>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-sm">
        <div className="bg-surface rounded-lg p-md shadow-card text-center">
          <DollarSign className="w-6 h-6 text-primary mx-auto mb-1" />
          <div className="text-lg font-bold text-gray-900">${totalDonated}</div>
          <div className="text-xs text-gray-600">Total Donated</div>
        </div>
        
        <div className="bg-surface rounded-lg p-md shadow-card text-center">
          <Users className="w-6 h-6 text-accent mx-auto mb-1" />
          <div className="text-lg font-bold text-gray-900">{charitiesSupported}</div>
          <div className="text-xs text-gray-600">Charities Supported</div>
        </div>
        
        <div className="bg-surface rounded-lg p-md shadow-card text-center">
          <Award className="w-6 h-6 text-orange-500 mx-auto mb-1" />
          <div className="text-lg font-bold text-gray-900">92%</div>
          <div className="text-xs text-gray-600">Impact Score</div>
        </div>
      </div>

      {/* Impact Progress */}
      <div>
        <h3 className="text-lg font-semibold mb-md text-gray-900">Real-World Impact</h3>
        <div className="space-y-sm">
          {impactExamples.map((impact, index) => (
            <ImpactProgressBar key={index} {...impact} />
          ))}
        </div>
      </div>

      {/* Recent Donations */}
      <div>
        <h3 className="text-lg font-semibold mb-md text-gray-900">Recent Donations</h3>
        <div className="space-y-sm">
          {userDonations.slice(-3).map((donation, index) => (
            <div key={index} className="bg-surface rounded-lg p-md shadow-card">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">{donation.charityName}</div>
                  <div className="text-sm text-gray-600">{donation.timestamp}</div>
                </div>
                <div className="text-lg font-bold text-primary">${donation.amount}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;