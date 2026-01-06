'use client';

import { Code, Network, Server, Shield } from "lucide-react";

 const skills = [
    {
      category: "VoIP Protocols",
      icon: <Network className="w-6 h-6" />,
      items: ["SIP", "RTP/RTCP", "SDP", "H.323", "WebRTC", "MGCP"]
    },
    {
      category: "Platforms & Systems",
      icon: <Server className="w-6 h-6" />,
      items: ["Asterisk", "Cloud PBX", "FreePBX", "3CX", "BicomPBX", "VoIP Gateways", "Session Border Controllers"]
    },
    {
      category: "Security & QoS",
      icon: <Shield className="w-6 h-6" />,
      items: ["TLS/SRTP", "VPN", "Firewall Config", "Traffic Shaping", "DDoS Protection", "Fraud Prevention"]
    },
    {
      category: "Development",
      icon: <Code className="w-6 h-6" />,
      items: ["C++", "Linux", "AGI/AMI", "REST APIs", "Database Design", "Monitoring Tools"]
    }
  ];

export default function Skills(){
    return  <section id="skills" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Technical Skills</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl shadow-lg p-6 border border-blue-100 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-6 text-blue-600">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold ml-3 text-gray-900">{skill.category}</h3>
                </div>
                <ul className="space-y-3">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
}