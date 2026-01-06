"use client";

import { ChevronDown, Mail } from "lucide-react";
import { useMemo } from "react";

interface HeroProps {
  scrollToSection: (id: string) => void;
}

export default function Hero({ scrollToSection }: HeroProps) {
  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "50+", label: "Happy Clients" },
    { number: "99.9%", label: "Uptime Achieved" },
    { number: "24/7", label: "Support Available" }
  ];

  // Generate random positions once using useMemo
  const floatingNodes = useMemo(() => {
    return [...Array(20)].map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      animationDelay: Math.random() * 3,
      animationDuration: 2 + Math.random() * 3
    }));
  }, []);

  return (
    <section id="home" className="relative pt-32 pb-20 px-4 min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-black">
      {/* Animated Tech Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                          radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                          radial-gradient(circle at 40% 20%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)`
        }}></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, rgba(59, 130, 246, 0.03) 0px, transparent 1px, transparent 40px),
                          repeating-linear-gradient(90deg, rgba(59, 130, 246, 0.03) 0px, transparent 1px, transparent 40px)`
        }}></div>
      </div>

      {/* Floating Network Nodes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingNodes.map((node, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-500 rounded-full animate-pulse"
            style={{
              left: `${node.left}%`,
              top: `${node.top}%`,
              animationDelay: `${node.animationDelay}s`,
              animationDuration: `${node.animationDuration}s`
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <div className="inline-block mb-4 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full">
          <span className="text-blue-400 font-semibold">Voice over IP Engineer</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
          Building The Future of
          <span className="block bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Voice Communications
          </span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
          Transforming business communications through innovative VoIP solutions, 
          secure infrastructure, and cutting-edge technology.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-500/30 flex items-center"
          >
            <Mail className="w-5 h-5 mr-2" />
            Get In Touch
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition border border-white/20"
          >
            View My Work
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 animate-bounce">
          <ChevronDown className="w-8 h-8 text-blue-400 mx-auto" />
        </div>
      </div>
    </section>
  );
}