import React, { useState } from 'react';
import { Share2, BookOpen, Lightbulb, MessageCircle, Copy, Check } from 'lucide-react';

const educationSnippets = [
  {
    id: 1,
    title: "Miranda Rights Explained",
    category: "Civil Rights",
    type: "Did You Know?",
    content: "You only need to be read your Miranda rights if you're in custody AND being interrogated. If you're just being questioned but free to leave, police don't need to read them to you.",
    shareText: "🚨 Know Your Rights: Miranda rights only apply when you're in custody AND being interrogated. Being questioned while free to leave? No Miranda required! #KnowYourRights #LegalFacts",
    keyTakeaway: "Miranda rights = Custody + Interrogation",
    icon: "🚨"
  },
  {
    id: 2,
    title: "Landlord Entry Rules",
    category: "Housing",
    type: "Quick Tip",
    content: "In most states, landlords must give 24-48 hours notice before entering your rental unit, except for emergencies. 'I want to show the apartment' is NOT an emergency.",
    shareText: "🏠 Tenant Tip: Your landlord can't just walk in! Most states require 24-48 hours notice (except emergencies). Your home = your privacy! #TenantRights #Housing",
    keyTakeaway: "24-48 hours notice required for non-emergency entry",
    icon: "🏠"
  },
  {
    id: 3,
    title: "Workplace Break Rights",
    category: "Employment", 
    type: "Legal Fact",
    content: "Federal law doesn't require lunch or coffee breaks for most workers. However, if breaks are given, short breaks (5-20 min) must be paid, while meal breaks (30+ min) can be unpaid.",
    shareText: "☕ Work Rights: No federal law requires breaks, but if given: Short breaks (5-20 min) = paid, Meal breaks (30+ min) = can be unpaid. Know your state laws too! #WorkerRights #Employment",
    keyTakeaway: "Short breaks = paid, Meal breaks = can be unpaid",
    icon: "☕"
  },
  {
    id: 4,
    title: "Student Record Privacy",
    category: "Education",
    type: "Privacy Tip",
    content: "FERPA gives students over 18 (or parents of younger students) the right to see educational records and control who else can access them. Schools can't share your grades with others without permission.",
    shareText: "📚 Student Privacy: FERPA protects your educational records! Schools can't share your grades with others without your permission (if 18+) or parents' permission. #StudentRights #Privacy",
    keyTakeaway: "You control who sees your educational records",
    icon: "📚"
  },
  {
    id: 5,
    title: "Credit Report Rights",
    category: "Consumer Rights",
    type: "Money Tip",
    content: "You're entitled to one free credit report per year from each of the three major credit bureaus. That's three free reports annually! Get them at annualcreditreport.com.",
    shareText: "💳 Money Tip: You get 3 FREE credit reports per year (one from each bureau)! Check them at annualcreditreport.com to catch errors and fraud. #CreditRights #FinancialLiteracy",
    keyTakeaway: "3 free credit reports per year",
    icon: "💳"
  }
];

const categories = [
  { id: 'all', label: 'All Snippets' },
  { id: 'Civil Rights', label: 'Civil Rights' },
  { id: 'Housing', label: 'Housing' },
  { id: 'Employment', label: 'Employment' },
  { id: 'Education', label: 'Education' },
  { id: 'Consumer Rights', label: 'Consumer Rights' }
];

function EducationSnippets() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const filteredSnippets = selectedCategory === 'all' 
    ? educationSnippets 
    : educationSnippets.filter(snippet => snippet.category === selectedCategory);

  const handleShare = async (snippet) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: snippet.title,
          text: snippet.shareText,
          url: window.location.href
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      // Fallback to clipboard
      handleCopy(snippet);
    }
  };

  const handleCopy = async (snippet) => {
    try {
      await navigator.clipboard.writeText(snippet.shareText);
      setCopiedId(snippet.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.error('Failed to copy to clipboard');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Rights Education</h2>
        <p className="text-textSecondary">Bite-sized legal facts and tips you can learn and share with others.</p>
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

      {/* Snippets Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSnippets.map((snippet) => (
          <div key={snippet.id} className="card">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{snippet.icon}</span>
                <div>
                  <span className="inline-block px-2 py-1 bg-primary/20 text-primary text-xs rounded-md font-medium">
                    {snippet.type}
                  </span>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-textPrimary mb-2">{snippet.title}</h3>
            
            <p className="text-textSecondary text-sm mb-4 leading-relaxed">{snippet.content}</p>
            
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-3 mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <Lightbulb className="w-4 h-4 text-accent" />
                <span className="text-accent text-sm font-medium">Key Takeaway</span>
              </div>
              <p className="text-accent text-sm font-medium">{snippet.keyTakeaway}</p>
            </div>

            <div className="flex items-center space-x-2">
              <span className="inline-block px-2 py-1 bg-surface text-textSecondary text-xs rounded-md">
                {snippet.category}
              </span>
              
              <div className="flex-1"></div>
              
              <button
                onClick={() => handleShare(snippet)}
                className="p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-700 rounded-md transition-colors"
                title="Share snippet"
              >
                <Share2 className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => handleCopy(snippet)}
                className="p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-700 rounded-md transition-colors"
                title="Copy to clipboard"
              >
                {copiedId === snippet.id ? (
                  <Check className="w-4 h-4 text-accent" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredSnippets.length === 0 && (
        <div className="text-center py-8">
          <p className="text-textSecondary">No snippets found for the selected category.</p>
        </div>
      )}

      {/* Sharing Tips */}
      <div className="card bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
        <div className="flex items-start space-x-3">
          <MessageCircle className="w-6 h-6 text-accent mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-textPrimary mb-2">Share Knowledge, Build Community</h3>
            <p className="text-textSecondary text-sm mb-3">
              Help others learn their rights by sharing these snippets on social media, with friends, or in community groups.
            </p>
            <p className="text-accent text-sm font-medium">
              💡 Tip: Use the share button to spread awareness and empower your network!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EducationSnippets;