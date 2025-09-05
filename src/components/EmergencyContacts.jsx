import React, { useState } from 'react';
import { Phone, Mail, MapPin, Star, Lock } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const emergencyContacts = {
  free: [
    {
      id: 1,
      name: "National Legal Aid Hotline",
      phone: "1-800-555-0123",
      email: "help@legalaid.org",
      category: "General Legal Aid",
      situationType: "general",
      description: "24/7 legal assistance for low-income individuals"
    },
    {
      id: 2,
      name: "ACLU Rights Hotline",
      phone: "1-800-555-0124",
      email: "rights@aclu.org", 
      category: "Civil Rights",
      situationType: "police-encounter",
      description: "Civil liberties violations and police encounters"
    }
  ],
  premium: [
    {
      id: 3,
      name: "Emergency Immigration Lawyer",
      phone: "1-800-555-0125",
      email: "urgent@immigrationlaw.com",
      category: "Immigration",
      situationType: "immigration",
      description: "Immediate immigration crisis support",
      premium: true
    },
    {
      id: 4,
      name: "Tenant Rights Emergency Line",
      phone: "1-800-555-0126", 
      email: "help@tenantaid.org",
      category: "Housing",
      situationType: "eviction",
      description: "Emergency eviction and housing rights assistance",
      premium: true
    },
    {
      id: 5,
      name: "Workers Rights Crisis Line",
      phone: "1-800-555-0127",
      email: "support@workersrights.org",
      category: "Employment",
      situationType: "workplace",
      description: "Immediate workplace violation support",
      premium: true
    }
  ]
};

const categories = [
  { id: 'all', label: 'All Categories' },
  { id: 'general', label: 'General Legal Aid' },
  { id: 'police-encounter', label: 'Police Encounters' },
  { id: 'immigration', label: 'Immigration' },
  { id: 'eviction', label: 'Housing/Eviction' },
  { id: 'workplace', label: 'Workplace Rights' }
];

function EmergencyContacts() {
  const [selectedCategory, setSelectedCategory] = useState('all');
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

  const allContacts = [...emergencyContacts.free, ...(paidPremium ? emergencyContacts.premium : [])];
  
  const filteredContacts = selectedCategory === 'all' 
    ? allContacts 
    : allContacts.filter(contact => contact.situationType === selectedCategory);

  const handleCall = (phone) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleEmail = (email) => {
    window.open(`mailto:${email}`, '_self');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Emergency Contacts</h2>
        <p className="text-textSecondary">Quick access to legal aid and support when you need it most.</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`
              px-3 py-1 rounded-full text-sm font-medium transition-colors
              ${selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-surface text-textSecondary hover:text-textPrimary border border-border'
              }
            `}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Premium Access Card */}
      {!paidPremium && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-textPrimary">Premium Emergency Pack</h3>
              </div>
              <p className="text-textSecondary mb-4">
                Unlock specialized emergency contacts for immigration, housing, and workplace crises.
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

      {/* Contacts Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredContacts.map((contact) => (
          <div key={contact.id} className="card-interactive">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-lg font-semibold text-textPrimary">{contact.name}</h3>
                  {contact.premium && (
                    <Star className="w-4 h-4 text-primary" />
                  )}
                </div>
                <span className="inline-block px-2 py-1 bg-accent/20 text-accent text-xs rounded-md">
                  {contact.category}
                </span>
              </div>
            </div>
            
            <p className="text-textSecondary text-sm mb-4">{contact.description}</p>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <button 
                onClick={() => handleCall(contact.phone)}
                className="flex items-center justify-center space-x-2 bg-accent text-white px-4 py-2 rounded-md font-medium hover:bg-green-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </button>
              <button 
                onClick={() => handleEmail(contact.email)}
                className="flex items-center justify-center space-x-2 btn-secondary"
              >
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <div className="text-center py-8">
          <p className="text-textSecondary">No contacts found for the selected category.</p>
        </div>
      )}
    </div>
  );
}

export default EmergencyContacts;