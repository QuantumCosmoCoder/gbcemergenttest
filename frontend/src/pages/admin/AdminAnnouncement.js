import { useState, useEffect } from 'react';
import axios from 'axios';
import { Save } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminAnnouncement = () => {
  const [formData, setFormData] = useState({
    text: '',
    link: '',
    is_active: true
  });
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchAnnouncement();
  }, []);

  const fetchAnnouncement = async () => {
    try {
      const response = await axios.get(`${API}/announcement-bar`);
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching announcement:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');

    try {
      await axios.put(`${API}/announcement-bar`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStatus('success');
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  return (
    <div data-testid="admin-announcement">
      <h1 className="font-heading font-bold text-3xl text-foreground mb-8">Announcement Bar</h1>

      <div className="bg-white rounded-xl p-8 shadow-sm border border-border max-w-3xl">
        <p className="text-muted-foreground mb-6">
          This announcement appears at the top of your website. Toggle it on/off as needed.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="text" className="block text-sm font-medium text-foreground mb-2">
              Announcement Text *
            </label>
            <input
              type="text"
              id="text"
              data-testid="announcement-text-input"
              value={formData.text}
              onChange={(e) => setFormData({ ...formData, text: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="link" className="block text-sm font-medium text-foreground mb-2">
              Link (Optional)
            </label>
            <input
              type="text"
              id="link"
              data-testid="announcement-link-input"
              value={formData.link || ''}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              placeholder="/connect"
              className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Use relative path (e.g., /connect) or full URL
            </p>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_active"
              data-testid="announcement-active-checkbox"
              checked={formData.is_active}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
              className="w-4 h-4 text-primary border-input rounded focus:ring-primary"
            />
            <label htmlFor="is_active" className="ml-2 text-sm text-foreground">
              Active (display on website)
            </label>
          </div>

          <div className="flex items-center space-x-4">
            <button
              type="submit"
              data-testid="announcement-save-btn"
              className="flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all"
            >
              <Save size={20} />
              <span>Save Changes</span>
            </button>

            {status === 'success' && (
              <span className="text-primary font-medium">Saved successfully!</span>
            )}
            {status === 'error' && (
              <span className="text-red-600 font-medium">Error saving changes</span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminAnnouncement;