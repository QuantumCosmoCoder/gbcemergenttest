import { motion } from 'framer-motion';
import { Users, Heart, BookOpen, Calendar } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Connect = () => {
  const [prayerForm, setPrayerForm] = useState({
    name: '',
    email: '',
    prayer_request: '',
    is_public: false
  });
  const [status, setStatus] = useState('');

  const handlePrayerSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/forms/prayer`, prayerForm);
      setStatus('success');
      setPrayerForm({ name: '', email: '', prayer_request: '', is_public: false });
      setTimeout(() => setStatus(''), 5000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <div data-testid="connect-page" className="pt-20">
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4"
          >
            Get Connected
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-8 tracking-tight"
          >
            Find Your Place
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl leading-relaxed text-muted-foreground"
          >
            Life is better together. Connect with others, grow in your faith, and make a difference in our community.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-secondary rounded-2xl p-8 md:p-12">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="text-primary" size={28} />
              </div>
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Small Groups</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our small groups meet throughout the week in homes across Gurgaon. It's a great way to build deeper relationships, study the Bible together, and support one another in daily life.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Weekly meetings in various neighborhoods</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Groups for all ages and life stages</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Bible study, prayer, and fellowship</span>
                </li>
              </ul>
              <button className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all btn-hover">
                Join a Small Group
              </button>
            </div>

            <div className="bg-secondary rounded-2xl p-8 md:p-12">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Heart className="text-primary" size={28} />
              </div>
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Serve</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Using your gifts to serve others is one of the most fulfilling ways to grow in your faith. We have opportunities to serve both within our church and in the broader Gurgaon community.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Worship team and tech ministry</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Children's and youth ministries</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Community outreach and missions</span>
                </li>
              </ul>
              <button className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all btn-hover">
                Find Your Ministry
              </button>
            </div>

            <div className="bg-secondary rounded-2xl p-8 md:p-12">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="text-primary" size={28} />
              </div>
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Bible Studies</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Deepen your understanding of God's Word through our various Bible study opportunities. From topical studies to book-by-book explorations, there's something for everyone.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Men's and women's studies</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Young adults and couples groups</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Specialized topical series</span>
                </li>
              </ul>
              <button className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all btn-hover">
                Explore Studies
              </button>
            </div>

            <div className="bg-secondary rounded-2xl p-8 md:p-12">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Calendar className="text-primary" size={28} />
              </div>
              <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Events</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Throughout the year, we host various events designed to help you connect with others and grow in your faith. From family gatherings to service projects, there's always something happening.
              </p>
              <ul className="space-y-3 text-muted-foreground mb-8">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Quarterly community gatherings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Annual retreats and conferences</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Family-friendly activities</span>
                </li>
              </ul>
              <button className="bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all btn-hover">
                View Events Calendar
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-6 text-center">Prayer Requests</h2>
          <p className="text-center text-muted-foreground mb-8">
            We believe in the power of prayer. Share your prayer request with us, and our team will be praying for you.
          </p>
          <form onSubmit={handlePrayerSubmit} className="bg-white rounded-xl p-8 shadow-sm">
            <div className="space-y-6">
              <div>
                <label htmlFor="prayer-name" className="block text-sm font-medium text-foreground mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="prayer-name"
                  data-testid="prayer-name-input"
                  value={prayerForm.name}
                  onChange={(e) => setPrayerForm({ ...prayerForm, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="prayer-email" className="block text-sm font-medium text-foreground mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="prayer-email"
                  data-testid="prayer-email-input"
                  value={prayerForm.email}
                  onChange={(e) => setPrayerForm({ ...prayerForm, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="prayer-request" className="block text-sm font-medium text-foreground mb-2">
                  Prayer Request *
                </label>
                <textarea
                  id="prayer-request"
                  data-testid="prayer-request-input"
                  value={prayerForm.prayer_request}
                  onChange={(e) => setPrayerForm({ ...prayerForm, prayer_request: e.target.value })}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="is-public"
                  data-testid="prayer-public-checkbox"
                  checked={prayerForm.is_public}
                  onChange={(e) => setPrayerForm({ ...prayerForm, is_public: e.target.checked })}
                  className="w-4 h-4 text-primary border-input rounded focus:ring-primary"
                />
                <label htmlFor="is-public" className="ml-2 text-sm text-muted-foreground">
                  Allow this request to be shared with our prayer team
                </label>
              </div>

              <button
                type="submit"
                data-testid="prayer-submit-btn"
                className="w-full bg-primary text-white px-8 py-4 rounded-full text-base font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all btn-hover"
              >
                Submit Prayer Request
              </button>

              {status === 'success' && (
                <p data-testid="prayer-success-message" className="text-primary text-center font-medium">
                  Thank you. We're praying for you.
                </p>
              )}
              {status === 'error' && (
                <p data-testid="prayer-error-message" className="text-red-600 text-center font-medium">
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

export default Connect;