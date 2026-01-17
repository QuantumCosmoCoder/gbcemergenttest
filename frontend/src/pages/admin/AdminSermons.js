import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminSermons = () => {
  const [sermons, setSermons] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSermon, setEditingSermon] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    speaker: '',
    date: new Date().toISOString().split('T')[0],
    youtube_url: '',
    description: '',
    series: ''
  });

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
    try {
      const response = await axios.get(`${API}/sermons`);
      setSermons(response.data);
    } catch (error) {
      console.error('Error fetching sermons:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('admin_token');
    
    const payload = {
      ...formData,
      date: new Date(formData.date).toISOString()
    };

    try {
      if (editingSermon) {
        await axios.put(`${API}/admin/sermons/${editingSermon.id}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`${API}/admin/sermons`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      fetchSermons();
      closeModal();
    } catch (error) {
      console.error('Error saving sermon:', error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this sermon?')) return;
    
    const token = localStorage.getItem('admin_token');
    try {
      await axios.delete(`${API}/admin/sermons/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchSermons();
    } catch (error) {
      console.error('Error deleting sermon:', error);
    }
  };

  const openModal = (sermon = null) => {
    if (sermon) {
      setEditingSermon(sermon);
      setFormData({
        title: sermon.title,
        speaker: sermon.speaker,
        date: new Date(sermon.date).toISOString().split('T')[0],
        youtube_url: sermon.youtube_url,
        description: sermon.description || '',
        series: sermon.series || ''
      });
    } else {
      setEditingSermon(null);
      setFormData({
        title: '',
        speaker: '',
        date: new Date().toISOString().split('T')[0],
        youtube_url: '',
        description: '',
        series: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSermon(null);
  };

  return (
    <div data-testid="admin-sermons">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-heading font-bold text-3xl text-foreground">Sermons</h1>
        <button
          onClick={() => openModal()}
          data-testid="add-sermon-btn"
          className="flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all"
        >
          <Plus size={20} />
          <span>Add Sermon</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Speaker</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Series</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sermons.map((sermon) => (
              <tr key={sermon.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground font-medium">{sermon.title}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{sermon.speaker}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {new Date(sermon.date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{sermon.series || '-'}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => openModal(sermon)}
                      className="p-2 hover:bg-muted rounded transition-colors"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(sermon.id)}
                      className="p-2 hover:bg-muted rounded transition-colors text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sermons.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No sermons yet. Add your first sermon!
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-heading font-bold text-2xl text-foreground">
                {editingSermon ? 'Edit Sermon' : 'Add Sermon'}
              </h2>
              <button onClick={closeModal} className="p-2 hover:bg-muted rounded transition-colors">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Title *</label>
                <input
                  type="text"
                  data-testid="sermon-title-input"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Speaker *</label>
                <input
                  type="text"
                  data-testid="sermon-speaker-input"
                  value={formData.speaker}
                  onChange={(e) => setFormData({ ...formData, speaker: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Date *</label>
                <input
                  type="date"
                  data-testid="sermon-date-input"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">YouTube URL *</label>
                <input
                  type="url"
                  data-testid="sermon-youtube-input"
                  value={formData.youtube_url}
                  onChange={(e) => setFormData({ ...formData, youtube_url: e.target.value })}
                  required
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Series</label>
                <input
                  type="text"
                  data-testid="sermon-series-input"
                  value={formData.series}
                  onChange={(e) => setFormData({ ...formData, series: e.target.value })}
                  placeholder="e.g., Gospel of John"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                  data-testid="sermon-description-input"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  data-testid="sermon-save-btn"
                  className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-all"
                >
                  {editingSermon ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 border border-input rounded-lg font-medium hover:bg-muted transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSermons;