import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AnnouncementBar from "./components/AnnouncementBar";
import Home from "./pages/Home";
import About from "./pages/About";
import Visit from "./pages/Visit";
import Connect from "./pages/Connect";
import Sermons from "./pages/Sermons";
import Give from "./pages/Give";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAnnouncement from "./pages/admin/AdminAnnouncement";
import AdminNews from "./pages/admin/AdminNews";
import AdminSermons from "./pages/admin/AdminSermons";
import AdminFooter from "./pages/admin/AdminFooter";

const PublicLayout = ({ children }) => {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/visit" element={<PublicLayout><Visit /></PublicLayout>} />
          <Route path="/connect" element={<PublicLayout><Connect /></PublicLayout>} />
          <Route path="/sermons" element={<PublicLayout><Sermons /></PublicLayout>} />
          <Route path="/give" element={<PublicLayout><Give /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/*" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="announcement" element={<AdminAnnouncement />} />
            <Route path="news" element={<AdminNews />} />
            <Route path="sermons" element={<AdminSermons />} />
            <Route path="footer" element={<AdminFooter />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
