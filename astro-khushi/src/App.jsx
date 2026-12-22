import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Reviews from './pages/Reviews';
import Consultation from './pages/Consultation';
import Feedback from './pages/Feedback';
import Contact from './pages/Contact';
import './styles.css';

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><MainLayout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/reviews" element={<Reviews/>}/>
    <Route path="/consultation" element={<Consultation/>}/>
    <Route path="/feedback" element={<Feedback/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></MainLayout></BrowserRouter>;
}
