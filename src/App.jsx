import React, { useState } from 'react';
import { Shield, Phone, CheckSquare, Book, Share, Menu, X } from 'lucide-react';
import Header from './components/Header';
import EmergencyContacts from './components/EmergencyContacts';
import EmergencyChecklists from './components/EmergencyChecklists';
import KnowledgeBase from './components/KnowledgeBase';
import EducationSnippets from './components/EducationSnippets';

function App() {
  const [activeTab, setActiveTab] = useState('contacts');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: 'contacts', label: 'Emergency Contacts', icon: Phone, component: EmergencyContacts },
    { id: 'checklists', label: 'Emergency Checklists', icon: CheckSquare, component: EmergencyChecklists },
    { id: 'knowledge', label: 'Know Your Rights', icon: Book, component: KnowledgeBase },
    { id: 'education', label: 'Rights Education', icon: Share, component: EducationSnippets },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || EmergencyContacts;

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <div className="flex">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div className={`
          fixed left-0 top-16 h-full w-64 bg-surface border-r border-border z-50 transform transition-transform
          lg:relative lg:top-0 lg:translate-x-0 lg:z-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="text-lg font-semibold text-textPrimary">Menu</h2>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-700 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors text-left
                      ${activeTab === tab.id 
                        ? 'bg-primary text-white' 
                        : 'text-textSecondary hover:text-textPrimary hover:bg-gray-700'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Mobile Menu Button */}
          <div className="lg:hidden p-4 border-b border-border">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-gray-700 rounded-md"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Content Area */}
          <div className="p-4 lg:p-6">
            <ActiveComponent />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;