import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSquareGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Features' },
        { name: 'Pricing' },
        { name: 'Roadmap' },
        { name: 'API' },
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About' },
        { name: 'Blog' },
        { name: 'Careers' },
        { name: 'Press' },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center' },
        { name: 'Contact' },
        { name: 'Status' },
        { name: 'Report Bug' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy' },
        { name: 'Terms' },
        { name: 'Cookies' },
        { name: 'GDPR' },
      ]
    }
  ];

  const socialLinks = [
    { name: 'Twitter', icon: <FontAwesomeIcon icon={faSquareGithub} size='2x' />, url: 'https://github.com/yash-skl' },
    { name: 'LinkedIn', icon: <FontAwesomeIcon icon={faLinkedin} size='2x' />, url: 'https://www.linkedin.com/in/yash-shukla2/' },
    ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.png" alt="SpamShield logo" className="w-10 h-10 rounded-lg object-cover" />
              <span className="text-2xl font-bold">SpamShield</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Protect your inbox from unwanted spam and phishing attempts with our advanced AI-powered spam detection system.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-blue-500 rounded-lg flex items-center justify-center transition-colors duration-200"
                  title={social.name}
                >
                  <span className="text-lg text-indigo-400">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-semibold mb-4 text-white">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <button
                      type="button"
                      className="text-left text-gray-300 hover:text-blue-400 transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
            <p className="text-gray-300 text-sm mb-4">
              Get the latest updates on spam protection and security tips.
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} SpamShield. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Made with ❤️</span>
              <span>•</span>
              <span>Version 1.2.3</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
