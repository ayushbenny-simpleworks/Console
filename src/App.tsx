import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Dashboard from '@/pages/Dashboard';
import Monitoring from '@/pages/Monitoring';
import PhpUrls from '@/pages/PhpUrls';
import Servers from '@/pages/Servers';
import Alerts from '@/pages/Alerts';
import Customers from '@/pages/Customers';
import Credentials from '@/pages/Credentials';
import Logs from '@/pages/Logs';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="php-urls" element={<PhpUrls />} />
          <Route path="servers" element={<Servers />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="customers" element={<Customers />} />
          <Route path="credentials" element={<Credentials />} />
          <Route path="logs" element={<Logs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
