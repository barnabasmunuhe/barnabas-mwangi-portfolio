import { ArrowUpRight, Mail } from 'lucide-react';
// Added FaFacebook here
import { FaWhatsapp, FaXTwitter, FaLinkedinIn, FaGithub, FaInstagram, FaYoutube, FaFacebook } from 'react-icons/fa6';

const connections = [
  {
    name: "WhatsApp",
    description: "Fastest way to reach me.",
    icon: <FaWhatsapp size={28} />,
    color: "hover:border-green-500/50",
    bgColor: "bg-green-500/10",
    options: [
      { label: "Professional", url: "https://wa.me/254792010135" },
      { label: "Social", url: "https://wa.me/254718845348" }
    ]
  },
  {
    name: "Email",
    description: "For formal inquiries.",
    icon: <Mail size={28} />,
    color: "hover:border-purple-500/50",
    bgColor: "bg-purple-500/10",
    options: [
      { label: "Professional", url: "mailto:barnabasmunuhe.web3dev@gmail.com" }
    ]
  },
  {
    name: "X (Twitter)",
    description: "Where I share Web3 thoughts.",
    icon: <FaXTwitter size={28} />,
    color: "hover:border-white/50",
    bgColor: "bg-white/10",
    options: [
      { label: "@BarneyChainDev", url: "https://x.com/BarneyChainDev" }
    ]
  },
  {
    name: "LinkedIn",
    description: "Let's connect professionally.",
    icon: <FaLinkedinIn size={28} />,
    color: "hover:border-blue-500/50",
    bgColor: "bg-blue-500/10",
    options: [
      { label: "Barnabas Munuhe", url: "https://www.linkedin.com/in/barnabasmunuhe03/" }
    ]
  },
  {
    name: "GitHub",
    description: "Check out my open-source code.",
    icon: <FaGithub size={28} />,
    color: "hover:border-gray-400/50",
    bgColor: "bg-gray-500/10",
    options: [
      { label: "barnabasmunuhe", url: "https://github.com/barnabasmunuhe" }
    ]
  },
  {
    name: "YouTube",
    description: "Watch my developer content.",
    icon: <FaYoutube size={28} />,
    color: "hover:border-red-500/50",
    bgColor: "bg-red-500/10",
    options: [
      { label: "@princebarney03", url: "https://youtube.com/@princebarney03?si=WptChOk3exhzUNQw" }
    ]
  },
  // ADDED FACEBOOK CARD HERE
  {
    name: "Facebook",
    description: "Connect with me on Facebook.",
    icon: <FaFacebook size={28} />,
    color: "hover:border-blue-600/50",
    bgColor: "bg-blue-600/10",
    options: [
      { label: "Prince Barnabie", url: "https://facebook.com/princebarnabie/" }
    ]
  },
  {
    name: "Instagram",
    description: "A glimpse into my life.",
    icon: <FaInstagram size={28} />,
    color: "hover:border-pink-500/50",
    bgColor: "bg-pink-500/10",
    options: [
      { label: "princebarnprime", url: "https://www.instagram.com/princebarnprime/" }
    ]
  }
];

export default function Connect() {
  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto w-full flex flex-col justify-start min-h-full">
      
      <div className="mb-12 mt-4 md:mt-0">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Let's Connect</h1>
        <p className="text-gray-400 text-base md:text-lg">
          Whether you want to build something, discuss smart contract security, or just say hi—my inbox is always open.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        
        {connections.map((social, index) => (
          <div 
            key={index} 
            className={`p-6 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-md flex flex-col justify-between transition-all duration-300 ${social.color}`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-xl ${social.bgColor} text-white`}>
                {social.icon}
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-bold mb-1 text-white">{social.name}</h2>
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">{social.description}</p>
              
              <div className="flex flex-col gap-2">
                {social.options.map((opt, i) => (
                  <a 
                    key={i} 
                    href={opt.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between w-full bg-white/5 hover:bg-white/10 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:text-white transition-colors group/link"
                  >
                    <span className="truncate pr-2">{opt.label}</span>
                    <ArrowUpRight size={16} className="text-gray-500 group-hover/link:text-white transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}