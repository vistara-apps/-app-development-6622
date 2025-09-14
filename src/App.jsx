import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import ValueSelector from './components/ValueSelector';
import CharityCard from './components/CharityCard';
import ImpactDashboard from './components/ImpactDashboard';
import { usePaymentContext } from './hooks/usePaymentContext';
import { generateCharityRecommendations } from './services/aiService';
import { BarChart3, Sparkles } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const { createSession } = usePaymentContext();
  
  const [currentView, setCurrentView] = useState('onboarding');
  const [userValues, setUserValues] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [userDonations, setUserDonations] = useState([
    {
      id: 1,
      charityId: 'charity-1',
      charityName: 'Clean Water Foundation',
      amount: 25,
      timestamp: '2024-01-15',
      impactUpdate: 'Your donation helped provide clean water to 5 families'
    },
    {
      id: 2,
      charityId: 'charity-2',
      charityName: 'Education for All',
      amount: 50,
      timestamp: '2024-01-10',
      impactUpdate: 'Your donation helped educate 2 children for a month'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [donationInProgress, setDonationInProgress] = useState(false);

  const handleValuesSelection = async (selectedValues) => {
    setUserValues(selectedValues);
    
    if (selectedValues.length > 0) {
      setIsLoading(true);
      try {
        const charities = await generateCharityRecommendations(selectedValues);
        setRecommendations(charities);
        setCurrentView('recommendations');
      } catch (error) {
        console.error('Failed to get recommendations:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleDonation = async (charity) => {
    if (!isConnected) {
      alert('Please connect your wallet to donate');
      return;
    }

    setDonationInProgress(true);
    try {
      const donationAmount = "$25.00"; // Default donation amount
      await createSession(donationAmount);
      
      // Add donation to user's history
      const newDonation = {
        id: Date.now(),
        charityId: charity.id,
        charityName: charity.name,
        amount: 25,
        timestamp: new Date().toISOString().split('T')[0],
        impactUpdate: `Your donation to ${charity.name} is making a difference!`
      };
      
      setUserDonations(prev => [newDonation, ...prev]);
      
      alert(`Successfully donated $25 to ${charity.name}!`);
    } catch (error) {
      console.error('Donation failed:', error);
      alert('Donation failed. Please try again.');
    } finally {
      setDonationInProgress(false);
    }
  };

  const renderOnboarding = () => (
    <div className="space-y-md">
      <div className="text-center py-lg">
        <div className="w-16 h-16 bg-primary rounded-full mx-auto mb-md flex items-center justify-center">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to ImpactAI</h2>
        <p className="text-gray-600">
          Discover charities that align with your values, powered by AI insights.
        </p>
      </div>
      
      <ValueSelector
        variant="multiple"
        onSelectionChange={handleValuesSelection}
        selectedValues={userValues}
      />
      
      {isLoading && (
        <div className="text-center py-lg">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-gray-600">Finding perfect charities for you...</p>
        </div>
      )}
    </div>
  );

  const renderRecommendations = () => (
    <div className="space-y-md">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Charity Recommendations</h2>
          <p className="text-sm text-gray-600">AI-matched to your values</p>
        </div>
        <button
          onClick={() => setCurrentView('dashboard')}
          className="flex items-center gap-2 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <BarChart3 className="w-4 h-4" />
          <span className="text-sm">View Impact</span>
        </button>
      </div>

      <div className="space-y-md">
        {recommendations.map((charity) => (
          <CharityCard
            key={charity.id}
            charity={charity}
            onDonate={handleDonation}
          />
        ))}
      </div>

      <button
        onClick={() => setCurrentView('onboarding')}
        className="w-full py-3 text-primary font-medium hover:bg-primary/5 rounded-lg transition-colors"
      >
        Change Your Values
      </button>
    </div>
  );

  const renderDashboard = () => (
    <ImpactDashboard
      userDonations={userDonations}
      onBack={() => setCurrentView('recommendations')}
    />
  );

  return (
    <AppShell>
      {donationInProgress && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-lg text-center">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-md"></div>
            <p className="text-gray-900 font-medium">Processing donation...</p>
          </div>
        </div>
      )}

      {currentView === 'onboarding' && renderOnboarding()}
      {currentView === 'recommendations' && renderRecommendations()}
      {currentView === 'dashboard' && renderDashboard()}
    </AppShell>
  );
}

export default App;