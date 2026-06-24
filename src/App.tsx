import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import HomePage from "./routes/index";
import AboutPage from "./routes/om-oss";
import ServicesPage from "./routes/tjanster";
import ProjectsPage from "./routes/projekt";
import ContactPage from "./routes/kontakt";
import NotFound from "./routes/not-found";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="om-oss" element={<AboutPage />} />
        <Route path="tjanster" element={<ServicesPage />} />
        <Route path="projekt" element={<ProjectsPage />} />
        <Route path="kontakt" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
