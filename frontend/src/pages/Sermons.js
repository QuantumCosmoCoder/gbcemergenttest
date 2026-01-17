import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
    try {
      const response = await axios.get(`${API}/sermons`);
      setSermons(response.data);
    } catch (error) {
      console.error('Error fetching sermons:', error);
    } finally {
      setLoading(false);
    }
  };

  const getYouTubeId = (url) => {
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/);
    return match ? match[1] : null;
  };

  return (
    <div data-testid="sermons-page" className="pt-20">
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4"
          >
            Sermons
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-8 tracking-tight"
          >
            Watch & Listen
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl leading-relaxed text-muted-foreground"
          >
            Explore our library of messages from Sunday services and special events.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="text-center text-muted-foreground">
              <p>Loading sermons...</p>
            </div>
          ) : sermons.length === 0 ? (
            <div className="text-center text-muted-foreground">
              <p>No sermons available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sermons.map((sermon) => {
                const youtubeId = getYouTubeId(sermon.youtube_url);
                return (
                  <div
                    key={sermon.id}
                    data-testid={`sermon-card-${sermon.id}`}
                    className="bg-background rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all smooth-transition group"
                  >
                    <div className="relative aspect-video bg-muted overflow-hidden">
                      {youtubeId && (
                        <img
                          src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                          alt={sermon.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <a
                        href={sermon.youtube_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors"
                      >
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Play className="text-primary ml-1" size={28} fill="currentColor" />
                        </div>
                      </a>
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-muted-foreground mb-2">
                        {new Date(sermon.date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                      <h3 className="font-heading font-semibold text-xl text-foreground mb-2 line-clamp-2">
                        {sermon.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">{sermon.speaker}</p>
                      {sermon.description && (
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{sermon.description}</p>
                      )}
                      {sermon.series && (
                        <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                          {sermon.series}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Sermons;