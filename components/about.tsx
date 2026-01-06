"use client";

import { CheckCircle } from "lucide-react";


const items = ['VoIP Infrastructure Design',
     'SIP Implementation',
     'VoIP Security', 
     'System Integration',
     'AI Integration',
     'Voice Issue Troubleshooting'];

     
export default function About(){
    return(<section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                With extensive experience in VoIP technologies, I specialize in designing, deploying, and maintaining 
                enterprise-grade voice communication systems. My expertise spans across multiple platforms and protocols, 
                ensuring seamless integration and optimal performance.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I have successfully implemented solutions ranging from small business phone systems to large-scale 
                contact centers serving thousands of concurrent users. My approach combines technical excellence with 
                a deep understanding of business requirements.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                I&apos;m passionate about emerging technologies like WebRTC and cloud-native architectures, constantly 
                exploring new ways to enhance communication systems while maintaining security and reliability.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-lg p-8 border border-blue-100">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Core Expertise</h3>
              <div className="space-y-4">
                {items.map((item, i) => (
                  <div key={i} className="flex items-center">
                    <CheckCircle className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>);
}