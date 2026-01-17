import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Footer = () => {
  const [footerData, setFooterData] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');

  useEffect(() => {
    fetchFooterData();
  }, []);

  const fetchFooterData = async () => {
    try {
      const response = await axios.get(`${API}/footer`);
      setFooterData(response.data);
    } catch (error) {
      console.error('Error fetching footer data:', error);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/forms/newsletter`, { email: newsletterEmail });
      setNewsletterStatus('success');
      setNewsletterEmail('');
      setTimeout(() => setNewsletterStatus(''), 3000);
    } catch (error) {
      setNewsletterStatus('error');
      setTimeout(() => setNewsletterStatus(''), 3000);
    }
  };

  return (
    <footer data-testid="main-footer" className="bg-primary text-white py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-heading font-bold text-2xl mb-4">Gurgaon Bible Church</h3>
            <p className="text-primary-100 leading-relaxed mb-4">
              Following Jesus together in Gurgaon, India.
            </p>
            <div className="flex space-x-4">
              {footerData?.social_links?.facebook && (
                <a
                  href={footerData.social_links.facebook}
                  data-testid="social-facebook"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook size={18} />
                </a>
              )}
              {footerData?.social_links?.instagram && (
                <a
                  href={footerData.social_links.instagram}
                  data-testid="social-instagram"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={18} />
                </a>
              )}
              {footerData?.social_links?.youtube && (
                <a
                  href={footerData.social_links.youtube}
                  data-testid="social-youtube"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube size={18} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Service Times</h4>
            {footerData?.service_times?.map((time, index) => (
              <p key={index} className="text-primary-100 mb-2">
                {time}
              </p>
            ))}
            <div className="mt-6 space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span className="text-primary-100 text-sm">{footerData?.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span className="text-primary-100 text-sm">{footerData?.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span className="text-primary-100 text-sm">{footerData?.email}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Stay Connected</h4>
            <p className="text-primary-100 mb-4">Subscribe to our newsletter for updates and encouragement.</p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                data-testid="newsletter-email-input"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                data-testid="newsletter-submit-btn"
                className="w-full bg-accent text-white px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors"
              >
                Subscribe
              </button>
              {newsletterStatus === 'success' && (
                <p data-testid="newsletter-success" className="text-accent text-sm">Thank you for subscribing!</p>
              )}
              {newsletterStatus === 'error' && (
                <p data-testid="newsletter-error" className="text-red-300 text-sm">Something went wrong. Please try again.</p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-100 text-sm">
              © {new Date().getFullYear()} Gurgaon Bible Church. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/contact" className="text-primary-100 text-sm hover:text-white transition-colors">
                Contact
              </Link>
              <Link to="/admin" className="text-primary-100 text-sm hover:text-white transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;