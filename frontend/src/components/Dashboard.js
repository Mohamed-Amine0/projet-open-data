"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ShieldAlert, MapPin, Activity } from 'lucide-react';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

export default function Dashboard({ stats }) {
  if (!stats) return <div className="loader-container"><div className="spinner"><Activity /></div></div>;

  return (
    <>
      <div className="glass-card animate-fade-up delay-100">
        <h2 className="card-title">
          <MapPin size={16} style={{ color: '#3b82f6' }} />
          Crimes par Quartier
        </h2>
        <div style={{ height: '200px', width: '100%' }}>
          <ResponsiveContainer>
            <BarChart data={stats.by_borough} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={80} tick={{fill: '#64748b', fontSize: 11}} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
                itemStyle={{ color: '#0f172a', fontWeight: 500 }}
                cursor={{ fill: 'rgba(0,0,0,0.03)' }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card animate-fade-up delay-200">
        <h2 className="card-title">
          <ShieldAlert size={16} style={{ color: '#8b5cf6' }} />
          Niveau de Gravité
        </h2>
        <div style={{ height: '200px', width: '100%' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={stats.by_level}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={80}
                paddingAngle={5}
                dataKey="count"
                stroke="none"
              >
                {stats.by_level.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.98)', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '12px', color: '#0f172a', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}
                itemStyle={{ color: '#0f172a', fontWeight: 500 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card animate-fade-up delay-300">
        <h2 className="card-title">
          <Activity size={16} style={{ color: '#ec4899' }} />
          Top 5 Délits
        </h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {stats.top_types.map((type, idx) => (
            <li key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', fontSize: '13px' }}>
              <span style={{ color: '#334155', maxWidth: '75%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 500 }}>{type.name}</span>
              <span className="badge">{type.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
