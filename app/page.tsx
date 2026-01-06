"use client";

import React, { useState, useEffect } from 'react';
import { Phone, Mail, Linkedin, Github, Send, CheckCircle } from 'lucide-react';
import Nav from '@/components/nav';
import Hero from '@/components/hero';
import About from '@/components/about';
import Projects from '@/components/projects';
import Skills from '@/components/skills';
import Contact from '@/components/contact';

export default function VoIPPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id:string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

 


  return (
    <div className="min-h-screen bg-gray-50">
     <Nav 
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />
      {/* Hero Section with Tech Background */}
      <Hero scrollToSection={scrollToSection} />

      {/* About Section */}
      <About />

      {/* Projects Section */}
    <Projects />

      {/* Skills Section */}
     <Skills />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-4 border-t border-blue-500/20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">&copy; 2026 VoIP Engineer, Ahmed Rabie. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}