import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Heart, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [news, setNews] = useState([]);
  const [sermons, setSermons] = useState([]);

  useEffect(() => {
    fetchNews();
    fetchSermons();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await axios.get(`${API}/news`);
      setNews(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  const fetchSermons = async () => {
    try {
      const response = await axios.get(`${API}/sermons`);
      setSermons(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching sermons:', error);
    }
  };

  return (
    <div data-testid="home-page">
      <section
        className="relative min-h-[90vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(51, 92, 103, 0.7), rgba(51, 92, 103, 0.5)), url('https://images.unsplash.com/photo-1758599669009-5a9002c09487?w=1920')`
        }}
      >
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white/90 text-sm font-medium tracking-wide uppercase mb-6"
          >
            Gurgaon Bible Church
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-heading font-bold text-5xl md:text-7xl text-white mb-8 leading-tight tracking-tight"
            data-testid="hero-headline"
          >
            FOLLOWING JESUS TOGETHER
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/90 text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto"
          >
            Everyone is welcome. Everyone has a next best step. Everyone can make a difference.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/visit"
              data-testid="hero-visit-btn"
              className="inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded-full text-base font-medium shadow-2xl hover:bg-accent/90 transition-all btn-hover"
            >
              Plan Your Visit
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/sermons"
              data-testid="hero-sermons-btn"
              className="inline-flex items-center justify-center bg-white text-primary px-8 py-4 rounded-full text-base font-medium shadow-2xl hover:bg-white/90 transition-all btn-hover"
            >
              Watch Sermons
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4">
                Welcome Home
              </p>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6 tracking-tight">
                A Community Rooted in Faith
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                At Gurgaon Bible Church, we believe that faith is best lived in community. We're a diverse family united by our love for Jesus Christ and our commitment to following Him together.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground mb-8">
                Whether you're exploring faith for the first time or have walked with Jesus for years, you'll find a home here.
              </p>
              <Link
                to="/about"
                data-testid="learn-more-btn"
                className="inline-flex items-center text-primary font-medium hover:gap-3 transition-all"
              >
                Learn More About Us
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1753351056838-143bc3e4cf03?w=800"
                alt="Community gathering"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6">
              Get Connected
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find your place and grow in your faith through meaningful relationships and service.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all smooth-transition hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Small Groups</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Connect with others in a smaller, more intimate setting where you can grow in your faith and build lasting friendships.
              </p>
              <Link to="/connect" className="text-primary font-medium hover:gap-2 inline-flex items-center transition-all">
                Join a Group <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all smooth-transition hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Heart className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Serve Together</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Use your gifts and talents to make a difference in our church and community through various service opportunities.
              </p>
              <Link to="/connect" className="text-primary font-medium hover:gap-2 inline-flex items-center transition-all">
                Find Your Fit <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all smooth-transition hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Bible Studies</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Deepen your understanding of God's Word through our various Bible study groups and classes.
              </p>
              <Link to="/connect" className="text-primary font-medium hover:gap-2 inline-flex items-center transition-all">
                Explore Studies <ArrowRight className="ml-1" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {sermons.length > 0 && (
        <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
                  Latest Sermons
                </h2>
                <p className="text-lg text-muted-foreground">
                  Watch and listen to recent messages from our Sunday services.
                </p>
              </div>
              <Link
                to="/sermons"
                className="hidden md:inline-flex items-center text-primary font-medium hover:gap-3 transition-all"
              >
                View All <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {sermons.map((sermon) => (
                <div key={sermon.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all smooth-transition">
                  <div className="aspect-video bg-muted">
                    <img
                      src={`https://img.youtube.com/vi/${sermon.youtube_url.split('v=')[1]?.split('&')[0]}/maxresdefault.jpg`}
                      alt={sermon.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">
                      {new Date(sermon.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{sermon.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{sermon.speaker}</p>
                    <a
                      href={sermon.youtube_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-medium hover:gap-2 inline-flex items-center transition-all"
                    >
                      Watch <ArrowRight className="ml-1" size={16} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-secondary">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">
                Latest News & Announcements
              </h2>
              <p className="text-lg text-muted-foreground">
                Stay updated with what's happening at GBC.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {news.map((item) => (
                <div key={item.id} data-testid={`news-card-${item.id}`} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all smooth-transition">
                  {item.image_url && (
                    <div className="aspect-video bg-muted">
                      <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-2">
                      {new Date(item.publish_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;