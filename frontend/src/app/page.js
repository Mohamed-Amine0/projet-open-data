"use client";

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Dashboard from '@/components/Dashboard';
import { Activity } from 'lucide-react';
import axios from 'axios';

// Dynamically import MapComponent with no SSR
const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => <div className="loader-container"><Activity className="spinner" size={40} /></div>
});

const API_URL = 'http://127.0.0.1:8000/api';

export default function Home() {
  const [crimes, setCrimes] = useState([]);
  const [stats, setStats] = useState(null);
  const [hotspots, setHotspots] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [crimesRes, statsRes, hotspotsRes] = await Promise.all([
          axios.get(`${API_URL}/crimes`),
          axios.get(`${API_URL}/stats`),
          axios.get(`${API_URL}/hotspots`)
        ]);
        
        setCrimes(crimesRes.data);
        setStats(statsRes.data);
        setHotspots(hotspotsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="app-container">
      <main className="map-container animate-fade-up">
        <MapComponent crimes={crimes} hotspots={hotspots} />
      </main>

      <aside className="dashboard-sidebar animate-fade-up">
        <div className="header">
          <h1>NYPD Analytics</h1>
          <p>Analyse spatio-temporelle et prédiction des points chauds criminels à New York.</p>
        </div>
        
        <Dashboard stats={stats} />
      </aside>
    </div>
  );
}
