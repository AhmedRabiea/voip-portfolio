'use client';

  const projects = [
    {
      title: "Enterprise SIP Trunk Implementation",
      description: "Designed and deployed a scalable SIP trunking solution for a 200+ user organization, reducing telephony costs by 40% while improving call quality and reliability.",
      tech: ["Asterisk", "FreePBX", "SIP", "QoS"],
      impact: "40% cost reduction"
    },
    {
      title: "Cloud-Based Contact Center",
      description: "Built a cloud-native contact center solution with advanced features including IVR, call recording, real-time analytics, and CRM integration.",
      tech: ["Asterisk", "FreePBX", "RTPEngine"],
      impact: "1000+ concurrent calls"
    },
    {
      title: "AI Integration for Call Routing",
      description: "Implemented AI-driven call routing and voice recognition to enhance customer service efficiency and reduce wait times.",
      tech: ["AI", "SIP Trunking", "Call Routing", "Asterisk"],
      impact: "99.9% threat prevention"
    },
    {
      title: "Unified Communications Platform",
      description: "Developed an integrated UC solution combining voice, video, messaging, and presence across multiple devices and platforms.",
      tech: ["Multitenant", "WebRTC", "REST API"],
      impact: "Multi-platform support"
    }
  ];

export default function Projects(){
    return <section id="projects" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Featured Projects</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">{project.title}</h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold whitespace-nowrap ml-2">
                    {project.impact}
                  </span>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
}