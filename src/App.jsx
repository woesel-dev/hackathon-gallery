import { Routes, Route } from "react-router-dom";
import Layout from "./components/gallery/layout";
import Gallery from "./pages/gallery";
import Upload from "./pages/upload";
import Profile from "./pages/profile";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Layout>
  );
}

export default App;
