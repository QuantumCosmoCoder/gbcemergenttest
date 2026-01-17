import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AnnouncementBar = () => {
  const [announcement, setAnnouncement] = useState(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    fetchAnnouncement();
  }, []);

  const fetchAnnouncement = async () => {
    try {
      const response = await axios.get(`${API}/announcement-bar`);
      if (response.data.is_active) {
        setAnnouncement(response.data);
      }
    } catch (error) {
      console.error('Error fetching announcement:', error);
    }
  };

  if (!announcement || !isVisible || !announcement.is_active) return null;

  return (
    <div data-testid="announcement-bar" className="bg-primary text-white py-3 px-6 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        <p className="text-sm font-medium text-center">
          {announcement.link ? (
            <Link to={announcement.link} className="hover:underline">
              {announcement.text}
            </Link>
          ) : (
            announcement.text
          )}
        </p>
        <button
          data-testid="announcement-close-btn"
          onClick={() => setIsVisible(false)}
          className="absolute right-6 top-1/2 -translate-y-1/2 hover:bg-white/10 p-1 rounded transition-colors"
          aria-label="Close announcement"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBar;