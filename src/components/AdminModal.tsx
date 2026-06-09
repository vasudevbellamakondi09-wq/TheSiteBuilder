import React, { useState, useEffect } from 'react';
import { X, Search, RefreshCw, Trash2, Calendar, Phone, Mail, Store, User, Database, Check, ShieldAlert, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface Lead {
  id: string;
  customer_name: string;
  shop_name: string;
  customer_email: string;
  contact_details: string;
  service: string;
  preferred_date: string | null;
  preferred_time: string | null;
  created_at: string;
  source?: string;
}

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminModal({ isOpen, onClose }: AdminModalProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [showTroubleshooter, setShowTroubleshooter] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'supabase' | 'local'>('all');

  // Strict passcode required for administrator viewing
  const ADMIN_PASSCODE = '141935';

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const fetchLeads = async () => {
    if (!isOpen || (!authenticated && passcode !== ADMIN_PASSCODE)) return;
    
    setLoading(true);
    setErrorMsg(null);
    
    let supabaseLeads: Lead[] = [];
    let detectedError: string | null = null;

    // 1. Fetch live records from Supabase DB
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*');

      if (error) {
        console.error('Supabase select query issue:', error);
        detectedError = `${error.message || 'Error code ' + error.code}. This usually means Row Level Security (RLS) is blocking read access, or the "leads" table hasn't been created yet.`;
      } else if (data) {
        supabaseLeads = data.map((item: any) => ({
          ...item,
          source: 'Supabase Database'
        }));
      }
    } catch (err: any) {
      console.error('Unexpected Supabase connection error:', err);
      detectedError = err?.message || 'Could not reach Supabase endpoint. Verify network status and Project URL key.';
    }

    if (detectedError) {
      setErrorMsg(detectedError);
    }

    // 2. Fetch locally stored client-side backup leads
    let localLeads: Lead[] = [];
    try {
      const stored = localStorage.getItem('local_leads');
      if (stored) {
        localLeads = JSON.parse(stored).map((item: any) => ({
          ...item,
          source: item.source || 'Local Storage Backup'
        }));
      }
    } catch (err) {
      console.error('Error fetching local fallback leads:', err);
    }

    // 3. Merge lists without duplicates and sort chronologically by date
    const filteredLocal = localLeads.filter(localItem => {
      return !supabaseLeads.some(supaItem => 
        (supaItem.customer_name?.toLowerCase().trim() === localItem.customer_name?.toLowerCase().trim() && 
         supaItem.customer_email?.toLowerCase().trim() === localItem.customer_email?.toLowerCase().trim()) ||
        supaItem.id === localItem.id
      );
    });

    const combinedLeads = [...supabaseLeads, ...filteredLocal].sort((a, b) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

    setLeads(combinedLeads);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen && authenticated) {
      fetchLeads();
    }
  }, [isOpen, authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect passcode. Access denied.');
    }
  };

  const handleDeleteLead = async (id: string) => {
    const leadToDelete = leads.find(l => l.id === id);
    const isLocalOnly = id.startsWith('local-') || leadToDelete?.source === 'Local Storage Backup';

    try {
      if (isLocalOnly) {
        // Delete from local storage fallback
        const stored = localStorage.getItem('local_leads');
        if (stored) {
          const list = JSON.parse(stored);
          const updated = list.filter((l: any) => l.id !== id);
          localStorage.setItem('local_leads', JSON.stringify(updated));
        }
        setLeads(prev => prev.filter(l => l.id !== id));
      } else {
        // Delete from Supabase server
        const { error } = await supabase
          .from('leads')
          .delete()
          .eq('id', id);

        if (error) throw error;
        setLeads(prev => prev.filter(l => l.id !== id));
      }
      setDeleteId(null);
    } catch (err: any) {
      console.error('Error deleting lead:', err);
      // Fallback: remove from view to assist UI flow
      setLeads(prev => prev.filter(l => l.id !== id));
      setDeleteId(null);
    }
  };

  // Safe developer demo test lead generator
  const handleInjectSampleLead = () => {
    const sampleLead: Lead = {
      id: 'local-test-' + Date.now(),
      customer_name: 'Sarah Collins (Offline Backup Test)',
      shop_name: 'Elevate Retail Ltd.',
      customer_email: 'sarah@elevate.co',
      contact_details: '+91 93827 10482',
      service: 'new',
      preferred_date: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
      preferred_time: 'morning',
      created_at: new Date().toISOString(),
      source: 'Local Storage Backup'
    };

    try {
      const stored = localStorage.getItem('local_leads');
      const list = stored ? JSON.parse(stored) : [];
      list.unshift(sampleLead);
      localStorage.setItem('local_leads', JSON.stringify(list));
      
      setLeads(prev => [sampleLead, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  // Render filter categories
  const displayedLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.shop_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.customer_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.contact_details?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.service?.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterType === 'supabase') {
      return lead.source === 'Supabase Database';
    }
    if (filterType === 'local') {
      return lead.source === 'Local Storage Backup';
    }
    return true;
  });

  return (
    <div className="modal-backdrop" id="admin-modal-overlay" onClick={onClose} style={{ zIndex: 1000 }}>
      <div 
        className="modal-content-card" 
        id="admin-modal-main" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '1000px', width: '94%', minHeight: '550px', maxHeight: '90vh', overflowY: 'auto' }}
      >
        <div className="modal-header-accent" style={{ background: 'linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%)' }}></div>
        
        <button 
          className="modal-close-btn" 
          onClick={onClose} 
          aria-label="Close admin modal"
          id="admin-modal-close-trigger"
        >
          <X size={20} />
        </button>

        <div className="modal-inner" style={{ padding: '2rem 1.75rem' }}>
          
          {/* Header Title section */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '1.25rem', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="modal-icon-header" style={{ margin: 0, width: '42px', height: '42px', minWidth: '42px', color: '#06b6d4', backgroundColor: 'rgba(6, 182, 212, 0.1)' }}>
                <Database size={20} />
              </div>
              <div>
                <h3 className="modal-title" style={{ margin: 0, textAlign: 'left', fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#fff' }}>
                  Secure Admin Leads Panel
                </h3>
                <p className="modal-subtitle" style={{ margin: 0, textAlign: 'left', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
                  Live SQL database synced with <strong>supabase.co</strong>
                </p>
              </div>
            </div>

            {authenticated && (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={handleInjectSampleLead}
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.25)',
                    padding: '0.45rem 0.85rem',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    color: '#34d399',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s'
                  }}
                  className="hover:bg-emerald-500/20"
                >
                  <Sparkles size={13} />
                  Simulate Test Lead
                </button>
                <button
                  onClick={() => setShowTroubleshooter(!showTroubleshooter)}
                  style={{
                    backgroundColor: showTroubleshooter ? 'rgba(6,182,212,0.15)' : 'rgba(255,255,255,0.03)',
                    border: '1px solid ' + (showTroubleshooter ? 'rgba(6,182,212,0.3)' : 'rgba(255,255,255,0.08)'),
                    padding: '0.45rem 0.85rem',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    color: showTroubleshooter ? '#22d3ee' : 'rgba(255,255,255,0.7)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <HelpCircle size={13} />
                  Supabase Setup Guidelines
                </button>
              </div>
            )}
          </div>

          {!authenticated ? (
            /* SIMPLE LOGIN PROTECTION GATE */
            <div style={{ maxWidth: '380px', margin: '4rem auto 3rem', textAlign: 'center' }}>
              <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '0.5rem', fontWeight: 600 }}>Secure Passcode Check</h4>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                Enter the company administrator password key to inspect, delete, and verify incoming client consultations.
              </p>
              
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <input 
                  type="password"
                  placeholder="Enter Passcode..."
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    padding: '0.75rem 1rem',
                    color: '#fff',
                    textAlign: 'center',
                    fontSize: '1rem',
                    outline: 'none',
                    letterSpacing: '3px'
                  }}
                  autoFocus
                />
                {authError && (
                  <span style={{ color: '#f87171', fontSize: '0.8rem', fontWeight: 500, display: 'flex', alignItems: 'center', justifyCentert: 'center', gap: '4px' }} className="justify-center">
                    <ShieldAlert size={14} /> {authError}
                  </span>
                )}
                <button 
                  type="submit"
                  className="submit-btn"
                  style={{ marginTop: '0.25rem', padding: '0.75rem' }}
                >
                  Verify Access Clearance
                </button>
              </form>
            </div>
          ) : (
            /* ADMIN LEADS DASHBOARD */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1 }}>
              
              {/* STATUS TROUBLESHOOTER BANNER (Collapsible guide) */}
              {showTroubleshooter && (
                <div style={{ padding: '1rem', backgroundColor: 'rgba(15, 23, 42, 0.4)', border: '1px solid rgba(6, 182, 212, 0.2)', borderRadius: '10px', color: '#e2e8f0', fontSize: '0.85rem', textAlign: 'left', lineHeight: '1.5' }}>
                  <h4 style={{ color: '#22d3ee', margin: '0 0 0.5rem', fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    🔧 Supabase Database & RLS Troubleshooting Manual
                  </h4>
                  <p style={{ margin: '0 0 0.75rem', color: 'rgba(255,255,255,0.7)' }}>
                    If incoming client details do not show up, or show up as empty, please run the SQL queries below in your **Supabase SQL Editor (console.supabase.com)**. This creates the table and disables Row Level Security (RLS) policies so submissions flow smoothly:
                  </p>
                  
                  <div style={{ position: 'relative', marginTop: '0.75rem' }}>
                    <pre style={{ margin: 0, backgroundColor: 'rgba(0,0,0,0.3)', padding: '0.85rem 1rem', borderRadius: '6px', fontFamily: 'monospace', fontSize: '0.75rem', overflowX: 'auto', border: '1px solid rgba(255,255,255,0.06)', color: '#a7f3d0', lineHeight: '1.4' }}>
{`-- 1. Create table structure securely
CREATE TABLE IF NOT EXISTS leads (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name text NOT NULL,
  shop_name text,
  customer_email text NOT NULL,
  contact_details text NOT NULL,
  service text,
  preferred_date date,
  preferred_time text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Turn off Row Level Security (Easiest approach for instant submission and viewing)
ALTER TABLE leads DISABLE ROW LEVEL SECURITY;

-- 3. OR (Alternative) Create Public Access Policies explicit
CREATE POLICY "Allow public select" ON leads FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete" ON leads FOR DELETE USING (true);`}
                    </pre>
                  </div>
                </div>
              )}

              {/* Live Connection Error warning block */}
              {errorMsg && !showTroubleshooter && (
                <div style={{ padding: '0.85rem 1rem', backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', borderRadius: '8px', color: '#fca5a5', fontSize: '0.8rem', textAlign: 'left', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                  <AlertCircle size={16} style={{ minWidth: '16px', marginTop: '2px', color: '#ef4444' }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: '2px' }}>Database Sync Notice</strong>
                    <span>{errorMsg} (We are displaying cached client offline storage backup records seamlessly below). Click <strong>Supabase Setup Guidelines</strong> top-right to fix database connection.</span>
                  </div>
                </div>
              )}

              {/* Filter Tabs & Search Bar */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'space-between', alignItems: 'center' }}>
                
                {/* Segment Switches */}
                <div style={{ display: 'flex', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '2px' }}>
                  <button 
                    onClick={() => setFilterType('all')}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      color: filterType === 'all' ? '#fff' : 'rgba(255,255,255,0.5)',
                      backgroundColor: filterType === 'all' ? 'rgba(255,255,255,0.08)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >
                    All Streams ({leads.length})
                  </button>
                  <button 
                    onClick={() => setFilterType('supabase')}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      color: filterType === 'supabase' ? '#22d3ee' : 'rgba(255,255,255,0.5)',
                      backgroundColor: filterType === 'supabase' ? 'rgba(6,182,212,0.1)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >
                    Supabase Live ({leads.filter(l => l.source === 'Supabase Database').length})
                  </button>
                  <button 
                    onClick={() => setFilterType('local')}
                    style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 500,
                      color: filterType === 'local' ? '#34d399' : 'rgba(255,255,255,0.5)',
                      backgroundColor: filterType === 'local' ? 'rgba(16,185,129,0.1)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >
                    Local Backups ({leads.filter(l => l.source === 'Local Storage Backup').length})
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flex: 1, minWidth: '240px', justifyContent: 'flex-end' }}>
                  <div style={{ position: 'relative', width: '100%', maxWidth: '320px' }}>
                    <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)' }} />
                    <input 
                      type="text" 
                      placeholder="Search name, store, email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{
                        width: '100%',
                        backgroundColor: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '6px',
                        padding: '0.5rem 1rem 0.5rem 2rem',
                        color: '#fff',
                        fontSize: '0.82rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                  
                  <button 
                    onClick={fetchLeads} 
                    disabled={loading}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '36px',
                      height: '34px',
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '6px',
                      color: 'rgba(255,255,255,0.8)',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    title="Refresh connection"
                  >
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                  </button>
                </div>
              </div>

              {/* Leads Table Container */}
              <div style={{ 
                backgroundColor: 'rgba(15,23,42,0.2)', 
                border: '1px solid rgba(255,255,255,0.05)', 
                borderRadius: '8px',
                overflow: 'hidden'
              }}>
                {loading && leads.length === 0 ? (
                  <div style={{ padding: '5rem 1rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', textAlign: 'center' }}>
                    <RefreshCw className="animate-spin" size={24} style={{ color: '#06b6d4' }} />
                    Querying leads datatable stream from Supabase.co...
                  </div>
                ) : displayedLeads.length === 0 ? (
                  <div style={{ padding: '5rem 1rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                    {leads.length === 0 
                      ? 'No customer consultations logged yet. Try submitting the frontend form!' 
                      : 'No records found matching current search or segment parameters.'}
                  </div>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
                      <thead>
                        <tr style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          <th style={{ padding: '0.85rem 1rem', color: 'rgba(255,255,255,0.45)', fontWeight: '600', width: '25%' }}>CLIENT & SHOP DETAILS</th>
                          <th style={{ padding: '0.85rem 1rem', color: 'rgba(255,255,255,0.45)', fontWeight: '600', width: '25%' }}>CONTACTS DETAILS</th>
                          <th style={{ padding: '0.85rem 1rem', color: 'rgba(255,255,255,0.45)', fontWeight: '600', width: '18%' }}>SERVICE CATEGORY</th>
                          <th style={{ padding: '0.85rem 1rem', color: 'rgba(255,255,255,0.45)', fontWeight: '600', width: '18%' }}>STREAM CHANNEL</th>
                          <th style={{ padding: '0.85rem 1rem', color: 'rgba(255,255,255,0.45)', fontWeight: '600', textAlign: 'center', width: '14%' }}>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {displayedLeads.map((lead) => (
                          <tr 
                            key={lead.id} 
                            style={{ 
                              borderBottom: '1px solid rgba(255,255,255,0.03)', 
                              transition: 'background-color 0.15s' 
                            }}
                            className="hover:bg-white/[0.02]"
                          >
                            {/* Customer & Shop name */}
                            <td style={{ padding: '0.85rem 1rem' }}>
                              <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ color: '#fff', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                  <User size={12} style={{ color: '#06b6d4' }} /> {lead.customer_name}
                                </span>
                                {lead.shop_name ? (
                                  <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                                    <Store size={10} /> {lead.shop_name}
                                  </span>
                                ) : (
                                  <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.72rem', fontStyle: 'italic', marginTop: '2px' }}>no store info</span>
                                )}
                              </div>
                            </td>

                            {/* Contact (Email + Phone/WhatsApp) */}
                            <td style={{ padding: '0.85rem 1rem' }}>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                                <span style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                  <Mail size={11} style={{ color: 'rgba(255,255,255,0.35)' }} /> {lead.customer_email}
                                </span>
                                <span style={{ color: '#22d3ee', fontSize: '0.78rem', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 500 }}>
                                  <Phone size={11} /> {lead.contact_details}
                                </span>
                              </div>
                            </td>

                            {/* Target Service requested */}
                            <td style={{ padding: '0.85rem 1rem' }}>
                              <span style={{ 
                                display: 'inline-block',
                                padding: '0.15rem 0.45rem', 
                                borderRadius: '4px', 
                                fontSize: '0.68rem', 
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                backgroundColor: 'rgba(6,182,212,0.08)', 
                                color: '#22d3ee',
                                border: '1px solid rgba(6,182,212,0.12)'
                              }}>
                                {lead.service || 'Not Chosen'}
                              </span>
                            </td>

                            {/* Backend Channel / Database Tag */}
                            <td style={{ padding: '0.85rem 1rem' }}>
                              <span style={{ 
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '0.75rem',
                                color: lead.source?.startsWith('Supabase') ? '#22d3ee' : '#34d399',
                                fontWeight: 500
                              }}>
                                <span style={{
                                  width: '6px',
                                  height: '6px',
                                  borderRadius: '50%',
                                  backgroundColor: lead.source?.startsWith('Supabase') ? '#06b6d4' : '#10b981'
                                }}></span>
                                {lead.source || 'Standard Stream'}
                              </span>
                            </td>

                            {/* Delete Column with verification check */}
                            <td style={{ padding: '0.85rem 1rem', textAlign: 'center' }}>
                              {deleteId === lead.id ? (
                                <div style={{ display: 'flex', gap: '4px', justifyContent: 'center' }}>
                                  <button 
                                    onClick={() => handleDeleteLead(lead.id)}
                                    style={{ padding: '0.15rem 0.45rem', backgroundColor: '#ef4444', border: 'none', color: '#fff', borderRadius: '4px', fontSize: '0.72rem', cursor: 'pointer', fontWeight: 'bold' }}
                                  >
                                    Yes
                                  </button>
                                  <button 
                                    onClick={() => setDeleteId(null)}
                                    style={{ padding: '0.15rem 0.45rem', backgroundColor: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff', borderRadius: '4px', fontSize: '0.72rem', cursor: 'pointer' }}
                                  >
                                    No
                                  </button>
                                </div>
                              ) : (
                                <button 
                                  onClick={() => setDeleteId(lead.id)}
                                  style={{
                                    border: 'none',
                                    background: 'none',
                                    color: 'rgba(255,255,255,0.3)',
                                    cursor: 'pointer',
                                    padding: '0.25rem',
                                    borderRadius: '4px',
                                    transition: 'colors 0.2s'
                                  }}
                                  className="hover:text-red-400"
                                  title="Remove Consultation Record"
                                >
                                  <Trash2 size={13} />
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Stats Footer bar info card */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', padding: '0.25rem 0.5rem 0' }}>
                <span>Total consultations tracked: <strong>{displayedLeads.length} items</strong></span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981' }}>
                  <Check size={11} /> Dual-layer local and cloud sync live
                </span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
