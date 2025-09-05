import React, { useState } from 'react';
import { Search, BookOpen, Users, Shield, Home, Briefcase } from 'lucide-react';

const knowledgeArticles = [
  {
    id: 1,
    title: "Your Rights During Police Encounters",
    category: "Civil Rights",
    icon: Shield,
    summary: "Understanding your constitutional rights when interacting with law enforcement.",
    content: `
      <h3>Key Rights to Remember:</h3>
      <ul>
        <li><strong>Right to Remain Silent:</strong> You are not required to answer questions beyond providing basic identification in most states.</li>
        <li><strong>Right to Refuse Searches:</strong> Police generally need a warrant or your consent to search you or your property.</li>
        <li><strong>Right to Leave:</strong> If you're not under arrest, you have the right to leave. Always ask "Am I free to go?"</li>
        <li><strong>Right to an Attorney:</strong> If arrested, clearly state "I want to speak to a lawyer" and stop answering questions.</li>
      </ul>
      
      <h3>What to Do:</h3>
      <ul>
        <li>Stay calm and keep your hands visible</li>
        <li>Do not argue, resist, or run, even if you believe the stop is unfair</li>
        <li>Remember details for later - badge numbers, patrol car numbers, physical descriptions</li>
        <li>If you feel your rights were violated, file a complaint later</li>
      </ul>
    `,
    tags: ["police", "rights", "encounters", "constitutional"]
  },
  {
    id: 2,
    title: "Tenant Rights and Landlord Responsibilities",
    category: "Housing",
    icon: Home,
    summary: "Essential information about your rights as a renter and what landlords must provide.",
    content: `
      <h3>Your Rights as a Tenant:</h3>
      <ul>
        <li><strong>Right to Habitable Housing:</strong> Your landlord must maintain the property in livable condition.</li>
        <li><strong>Right to Privacy:</strong> Landlords must give proper notice (usually 24-48 hours) before entering.</li>
        <li><strong>Right to Security Deposit Return:</strong> You're entitled to get your deposit back, minus legitimate deductions.</li>
        <li><strong>Right Against Discrimination:</strong> Protected from discrimination based on race, religion, family status, etc.</li>
      </ul>
      
      <h3>Landlord Responsibilities:</h3>
      <ul>
        <li>Maintain heating, plumbing, and electrical systems</li>
        <li>Ensure the property meets local health and safety codes</li>
        <li>Make necessary repairs in a timely manner</li>
        <li>Provide proper notice for rent increases or evictions</li>
      </ul>
    `,
    tags: ["tenant", "housing", "landlord", "rent", "eviction"]
  },
  {
    id: 3,
    title: "Workplace Rights and Protections",
    category: "Employment",
    icon: Briefcase,
    summary: "Understanding your rights in the workplace and protections against unfair treatment.",
    content: `
      <h3>Key Workplace Rights:</h3>
      <ul>
        <li><strong>Right to Fair Wages:</strong> You must be paid at least minimum wage and overtime when applicable.</li>
        <li><strong>Right to Safe Working Conditions:</strong> Employers must provide a safe workplace free from known hazards.</li>
        <li><strong>Right Against Discrimination:</strong> Protection from discrimination based on protected characteristics.</li>
        <li><strong>Right to Take Leave:</strong> FMLA provides unpaid leave for qualifying family and medical reasons.</li>
      </ul>
      
      <h3>When to Seek Help:</h3>
      <ul>
        <li>Unpaid wages or wage theft</li>
        <li>Workplace harassment or discrimination</li>
        <li>Unsafe working conditions</li>
        <li>Retaliation for reporting violations</li>
      </ul>
    `,
    tags: ["employment", "workplace", "wages", "discrimination", "safety"]
  },
  {
    id: 4,
    title: "Student Rights in Educational Settings",
    category: "Education",
    icon: Users,
    summary: "Rights and protections for students in schools, colleges, and universities.",
    content: `
      <h3>Student Rights Include:</h3>
      <ul>
        <li><strong>Right to Free Speech:</strong> Students have First Amendment rights, though they may be limited in some contexts.</li>
        <li><strong>Right to Due Process:</strong> Fair procedures must be followed for disciplinary actions.</li>
        <li><strong>Right to Equal Education:</strong> Protection against discrimination in educational programs.</li>
        <li><strong>Right to Privacy:</strong> Educational records are protected under FERPA.</li>
      </ul>
      
      <h3>Special Protections:</h3>
      <ul>
        <li>Title IX protections against sex-based discrimination</li>
        <li>Section 504 accommodations for students with disabilities</li>
        <li>Right to appeal disciplinary decisions</li>
        <li>Protection of personal information and records</li>
      </ul>
    `,
    tags: ["student", "education", "school", "college", "discrimination"]
  }
];

const categories = [
  { id: 'all', label: 'All Topics', icon: BookOpen },
  { id: 'Civil Rights', label: 'Civil Rights', icon: Shield },
  { id: 'Housing', label: 'Housing', icon: Home },
  { id: 'Employment', label: 'Employment', icon: Briefcase },
  { id: 'Education', label: 'Education', icon: Users }
];

function KnowledgeBase() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredArticles = knowledgeArticles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  if (selectedArticle) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setSelectedArticle(null)}
            className="text-primary hover:text-blue-400 font-medium"
          >
            ← Back to Knowledge Base
          </button>
        </div>

        <div className="card">
          <div className="flex items-start space-x-3 mb-6">
            <div className="p-2 bg-primary/20 rounded-lg">
              <selectedArticle.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-textPrimary mb-2">{selectedArticle.title}</h1>
              <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-sm rounded-md">
                {selectedArticle.category}
              </span>
            </div>
          </div>

          <div 
            className="prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
          />

          <div className="mt-6 pt-6 border-t border-border">
            <h4 className="text-sm font-medium text-textSecondary mb-2">Related Topics:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedArticle.tags.map((tag) => (
                <span 
                  key={tag}
                  className="px-2 py-1 bg-surface text-textSecondary text-xs rounded-md border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Know Your Rights</h2>
        <p className="text-textSecondary">Essential legal information and rights summaries for common situations.</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
        <input
          type="text"
          placeholder="Search for rights information..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-surface border border-border rounded-lg text-textPrimary placeholder-textSecondary focus:outline-none focus:border-primary"
        />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
                ${selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-surface text-textSecondary hover:text-textPrimary border border-border'
                }
              `}
            >
              <Icon className="w-4 h-4" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredArticles.map((article) => {
          const Icon = article.icon;
          return (
            <div 
              key={article.id}
              className="card-interactive"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="flex items-start space-x-3 mb-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-textPrimary mb-1">{article.title}</h3>
                  <span className="inline-block px-2 py-1 bg-accent/20 text-accent text-xs rounded-md">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <p className="text-textSecondary text-sm mb-4">{article.summary}</p>
              
              <div className="flex flex-wrap gap-1">
                {article.tags.slice(0, 3).map((tag) => (
                  <span 
                    key={tag}
                    className="px-2 py-1 bg-surface text-textSecondary text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
                {article.tags.length > 3 && (
                  <span className="text-textSecondary text-xs">+{article.tags.length - 3} more</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-8">
          <p className="text-textSecondary">No articles found matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}

export default KnowledgeBase;