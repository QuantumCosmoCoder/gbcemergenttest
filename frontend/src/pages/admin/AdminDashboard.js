import { useState, useEffect } from 'react';
import { FileText, Users, Mail, Heart } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    news: 0,
    sermons: 0,
    submissions: 0
  });
  const [recentSubmissions, setRecentSubmissions] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem('admin_token');
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const [newsRes, sermonsRes, submissionsRes] = await Promise.all([
        axios.get(`${API}/admin/news`, { headers }),
        axios.get(`${API}/sermons`),
        axios.get(`${API}/admin/form-submissions`, { headers })
      ]);

      setStats({
        news: newsRes.data.length,
        sermons: sermonsRes.data.length,
        submissions: submissionsRes.data.length
      });

      setRecentSubmissions(submissionsRes.data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const getSubmissionIcon = (type) => {
    switch (type) {
      case 'contact':
        return <Mail size={20} />;
      case 'prayer':
        return <Heart size={20} />;
      case 'visit':
        return <Users size={20} />;
      default:
        return <FileText size={20} />;
    }
  };

  return (
    <div data-testid="admin-dashboard">
      <h1 className="font-heading font-bold text-3xl text-foreground mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="text-primary" size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-foreground mb-1">{stats.news}</h3>
          <p className="text-muted-foreground">News Articles</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="text-primary" size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-foreground mb-1">{stats.sermons}</h3>
          <p className="text-muted-foreground">Sermons</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Mail className="text-primary" size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-foreground mb-1">{stats.submissions}</h3>
          <p className="text-muted-foreground">Form Submissions</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-border">
        <h2 className="font-heading font-bold text-xl text-foreground mb-6">Recent Form Submissions</h2>
        <div className="space-y-4">
          {recentSubmissions.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No submissions yet</p>
          ) : (
            recentSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="flex items-start space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  {getSubmissionIcon(submission.form_type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-foreground capitalize">
                      {submission.form_type} Form
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(submission.submitted_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {submission.data.name} - {submission.data.email}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;