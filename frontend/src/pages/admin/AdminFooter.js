import { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, Plus, Trash2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminFooter = () => {
  const [formData, setFormData] = useState({
    service_times: [],
    location: '',
    phone: '',
    email: '',
    social_links: {
      facebook: '',
      instagram: '',
      youtube: ''
    }
  });
  const [newServiceTime, setNewServiceTime] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchFooterData();
  }, []);

  const fetchFooterData = async () => {
    try {
      const response = await axios.get(`${API}/footer`);
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching footer data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');

    try {
      await axios.put(`${API}/admin/footer`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStatus('success');
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };

  const addServiceTime = () => {
    if (newServiceTime.trim()) {
      setFormData({
        ...formData,
        service_times: [...formData.service_times, newServiceTime.trim()]
      });
      setNewServiceTime('');
    }
  };

  const removeServiceTime = (index) => {
    setFormData({
      ...formData,
      service_times: formData.service_times.filter((_, i) => i !== index)
    });
  };

  return (
    <div data-testid="admin-footer">
      <h1 className="font-heading font-bold text-3xl text-foreground mb-8">Footer Settings</h1>

      <div className="bg-white rounded-xl p-8 shadow-sm border border-border max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Service Times</h2>
            <div className="space-y-3 mb-4">
              {formData.service_times.map((time, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={time}
                    readOnly
                    className="flex-1 px-4 py-2 rounded-lg border border-input bg-muted"
                  />
                  <button
                    type="button"
                    onClick={() => removeServiceTime(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                data-testid="service-time-input"
                value={newServiceTime}
                onChange={(e) => setNewServiceTime(e.target.value)}
                placeholder="e.g., Sundays at 10:00 AM"
                className="flex-1 px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="button"
                onClick={addServiceTime}
                data-testid="add-service-time-btn"
                className="flex items-center space-x-2 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Location *</label>
                <input
                  type="text"
                  data-testid="footer-location-input"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone *</label>
                <input
                  type="tel"
                  data-testid="footer-phone-input"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                <input
                  type="email"
                  data-testid="footer-email-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="font-heading font-semibold text-xl text-foreground mb-4">Social Media Links</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Facebook</label>
                <input
                  type="url"
                  data-testid="footer-facebook-input"
                  value={formData.social_links.facebook}
                  onChange={(e) => setFormData({
                    ...formData,
                    social_links: { ...formData.social_links, facebook: e.target.value }
                  })}
                  placeholder="https://facebook.com/..."
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Instagram</label>
                <input
                  type="url"
                  data-testid="footer-instagram-input"
                  value={formData.social_links.instagram}
                  onChange={(e) => setFormData({
                    ...formData,
                    social_links: { ...formData.social_links, instagram: e.target.value }
                  })}
                  placeholder="https://instagram.com/..."
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">YouTube</label>
                <input
                  type="url"
                  data-testid="footer-youtube-input"
                  value={formData.social_links.youtube}
                  onChange={(e) => setFormData({
                    ...formData,
                    social_links: { ...formData.social_links, youtube: e.target.value }
                  })}
                  placeholder="https://youtube.com/..."
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 pt-6">
            <button
              type="submit"
              data-testid="footer-save-btn"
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

export default AdminFooter;