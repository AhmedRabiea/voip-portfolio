"use client";

import { Menu, X } from 'lucide-react';

interface NavProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

export default function Nav({ mobileMenuOpen, setMobileMenuOpen, activeSection, scrollToSection }: NavProps) {
  return (
   
      <nav className="fixed w-full bg-black/95 backdrop-blur-sm shadow-lg z-50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Ahmed Rabie
            </div>
            
            {/* Desktop & Tablet Menu */}
            <div className="hidden sm:flex space-x-1">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-lg capitalize transition font-medium ${
                    activeSection === section
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="sm:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden bg-black/95 border-t border-blue-500/20">
            {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white capitalize transition"
              >
                {section}
              </button>
            ))}
          </div>
        )}
      </nav>
  )
}