import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Phone, Mail } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Visit = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visit_date: '',
    group_size: 1,
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/forms/visit`, formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', visit_date: '', group_size: 1, message: '' });
      setTimeout(() => setStatus(''), 5000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <div data-testid="visit-page" className="pt-20">
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4"
          >
            Plan Your Visit
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-8 tracking-tight"
          >
            We'd Love to Meet You
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl leading-relaxed text-muted-foreground"
          >
            Whether you're visiting for the first time or returning, we're excited to welcome you to Gurgaon Bible Church.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Service Times</h3>
              <p className="text-muted-foreground">Sundays at 10:00 AM</p>
              <p className="text-muted-foreground">Wednesdays at 7:00 PM</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Location</h3>
              <p className="text-muted-foreground">Gurgaon, Haryana</p>
              <p className="text-muted-foreground">India</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Phone</h3>
              <p className="text-muted-foreground">+91 XXX XXX XXXX</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">Email</h3>
              <p className="text-muted-foreground">info@gurgaonbiblechurch.org</p>
            </div>
          </div>

          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-6 text-center">What to Expect</h2>
            <div className="space-y-6 mb-12">
              <div>
                <h3 className="font-semibold text-xl text-foreground mb-2">Casual & Welcoming</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Come as you are! Our atmosphere is warm and casual. You'll find people in everything from jeans to traditional dress.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-xl text-foreground mb-2">Worship & Message</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our services include contemporary worship music and a practical, Bible-based message that's relevant to everyday life.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-xl text-foreground mb-2">Kids Are Welcome</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We have engaging programs for children of all ages during our services, so you can worship knowing your kids are having fun and learning too.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-secondary">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-6 text-center">Let Us Know You're Coming</h2>
          <p className="text-center text-muted-foreground mb-8">
            Fill out this form and we'll be ready to welcome you when you arrive.
          </p>
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  data-testid="visit-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  data-testid="visit-email-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  data-testid="visit-phone-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="visit_date" className="block text-sm font-medium text-foreground mb-2">
                    Preferred Visit Date *
                  </label>
                  <input
                    type="date"
                    id="visit_date"
                    data-testid="visit-date-input"
                    value={formData.visit_date}
                    onChange={(e) => setFormData({ ...formData, visit_date: e.target.value })}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label htmlFor="group_size" className="block text-sm font-medium text-foreground mb-2">
                    Group Size *
                  </label>
                  <input
                    type="number"
                    id="group_size"
                    data-testid="visit-group-size-input"
                    value={formData.group_size}
                    onChange={(e) => setFormData({ ...formData, group_size: parseInt(e.target.value) })}
                    min="1"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  data-testid="visit-message-input"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                data-testid="visit-submit-btn"
                className="w-full bg-primary text-white px-8 py-4 rounded-full text-base font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all btn-hover"
              >
                Submit Visit Plan
              </button>

              {status === 'success' && (
                <p data-testid="visit-success-message" className="text-primary text-center font-medium">
                  Thank you! We're looking forward to seeing you.
                </p>
              )}
              {status === 'error' && (
                <p data-testid="visit-error-message" className="text-red-600 text-center font-medium">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Visit;