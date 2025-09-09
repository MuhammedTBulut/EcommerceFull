import React, { useState, useEffect, FormEvent } from 'react';
import { useNotify } from 'react-admin';
import { Card, CardContent, Typography, Grid, Box, Button as MuiButton, TextField as MuiTextField, CircularProgress } from '@mui/material';
import { Business as BusinessIcon, Analytics as AnalyticsIcon, Security as SecurityIcon, Support as SupportIcon } from '@mui/icons-material';

// Modern, API‑driven Site Settings Management (Company Info, Statistics, Trust Values, Services)
// Uses dedicated backend endpoints:
// POST /api/sitesettings/company-info
// POST /api/sitesettings/statistics
// POST /api/sitesettings/trust-values
// POST /api/sitesettings/services
// GET  /api/sitesettings/company-info (public)
// GET  /api/sitesettings/statistics (public)
// GET  /api/sitesettings/trust-values (public)
// GET  /api/sitesettings/services (public)

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5095/api';

interface CompanyInfo {
  companyName: string;
  companyDescription: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  website: string;
}

interface StatisticsInfo {
  happyCustomers: string;
  yearsExperience: string;
  deliveredProducts: string;
  customerSatisfaction: string;
}

interface TrustValuesInfo {
  securityTitle: string;
  securityDescription: string;
  deliveryTitle: string;
  deliveryDescription: string;
  qualityTitle: string;
  qualityDescription: string;
}

interface ServicesInfo {
  support247Title: string;
  support247Description: string;
  corporateTitle: string;
  corporateDescription: string;
  consultingTitle: string;
  consultingDescription: string;
  technicalTitle: string;
  technicalDescription: string;
}

const defaultCompany: CompanyInfo = {
  companyName: '',
  companyDescription: '',
  phone: '',
  email: '',
  address: '',
  workingHours: '',
  website: ''
};
const defaultStats: StatisticsInfo = {
  happyCustomers: '',
  yearsExperience: '',
  deliveredProducts: '',
  customerSatisfaction: ''
};
const defaultTrust: TrustValuesInfo = {
  securityTitle: '',
  securityDescription: '',
  deliveryTitle: '',
  deliveryDescription: '',
  qualityTitle: '',
  qualityDescription: ''
};
const defaultServices: ServicesInfo = {
  support247Title: '',
  support247Description: '',
  corporateTitle: '',
  corporateDescription: '',
  consultingTitle: '',
  consultingDescription: '',
  technicalTitle: '',
  technicalDescription: ''
};

export const SettingsList = () => {
  const notify = useNotify();
  const [activeTab, setActiveTab] = useState<'company' | 'statistics' | 'trust' | 'services'>('company');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [company, setCompany] = useState<CompanyInfo>(defaultCompany);
  const [stats, setStats] = useState<StatisticsInfo>(defaultStats);
  const [trust, setTrust] = useState<TrustValuesInfo>(defaultTrust);
  const [services, setServices] = useState<ServicesInfo>(defaultServices);

  // Fetch all sections in parallel (cheap and keeps switch instant)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const [c, s, t, sv] = await Promise.all([
          fetch(`${API_BASE}/sitesettings/company-info`).then(r => r.json()),
          fetch(`${API_BASE}/sitesettings/statistics`).then(r => r.json()),
          fetch(`${API_BASE}/sitesettings/trust-values`).then(r => r.json()),
          fetch(`${API_BASE}/sitesettings/services`).then(r => r.json())
        ]);
        if (!mounted) return;
        setCompany({
          companyName: c.companyName || '',
          companyDescription: c.companyDescription || '',
          phone: c.phone || '',
          email: c.email || '',
          address: c.address || '',
          workingHours: c.workingHours || '',
          website: c.website || ''
        });
        setStats({
          happyCustomers: s.happyCustomers || '',
          yearsExperience: s.yearsExperience || '',
          deliveredProducts: s.deliveredProducts || '',
          customerSatisfaction: s.customerSatisfaction || ''
        });
        setTrust({
          securityTitle: t.securityTitle || '',
          securityDescription: t.securityDescription || '',
          deliveryTitle: t.deliveryTitle || '',
          deliveryDescription: t.deliveryDescription || '',
          qualityTitle: t.qualityTitle || '',
          qualityDescription: t.qualityDescription || ''
        });
        setServices({
          support247Title: sv.support247Title || '',
          support247Description: sv.support247Description || '',
          corporateTitle: sv.corporateTitle || '',
          corporateDescription: sv.corporateDescription || '',
          consultingTitle: sv.consultingTitle || '',
          consultingDescription: sv.consultingDescription || '',
          technicalTitle: sv.technicalTitle || '',
          technicalDescription: sv.technicalDescription || ''
        });
      } catch (e) {
        notify('Error loading settings', { type: 'error' });
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [notify]);

  const authHeader = () => ({ 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` });
  const post = (path: string, body: any) => fetch(`${API_BASE}/sitesettings/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeader() }, body: JSON.stringify(body) });

  const handleSave = async (section: 'company' | 'statistics' | 'trust' | 'services') => {
    try {
      setSaving(true);
      if (section === 'company') await post('company-info', company);
      if (section === 'statistics') await post('statistics', stats);
      if (section === 'trust') await post('trust-values', trust);
      if (section === 'services') await post('services', services);
      notify('Settings saved', { type: 'success' });
    } catch (e) {
      notify('Failed to save', { type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height={300}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h4" gutterBottom>Site Settings Management</Typography>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Grid container spacing={1}>
            {[
              { id: 'company', label: 'Company Info', icon: <BusinessIcon /> },
              { id: 'statistics', label: 'Statistics', icon: <AnalyticsIcon /> },
              { id: 'trust', label: 'Trust & Values', icon: <SecurityIcon /> },
              { id: 'services', label: 'Services', icon: <SupportIcon /> }
            ].map(tab => (
              <Grid item key={tab.id}>
                <MuiButton
                  variant={activeTab === tab.id ? 'contained' : 'outlined'}
                  onClick={() => setActiveTab(tab.id as any)}
                  startIcon={tab.icon}
                  sx={{ m: 0.5 }}
                >{tab.label}</MuiButton>
              </Grid>
            ))}
          </Grid>
        </Box>

        {activeTab === 'company' && (
          <CompanyInfoForm data={company} onChange={setCompany} onSave={() => handleSave('company')} saving={saving} />
        )}
        {activeTab === 'statistics' && (
          <StatisticsForm data={stats} onChange={setStats} onSave={() => handleSave('statistics')} saving={saving} />
        )}
        {activeTab === 'trust' && (
          <TrustValuesForm data={trust} onChange={setTrust} onSave={() => handleSave('trust')} saving={saving} />
        )}
        {activeTab === 'services' && (
          <ServicesForm data={services} onChange={setServices} onSave={() => handleSave('services')} saving={saving} />
        )}
      </CardContent>
    </Card>
  );
};

// Generic form props
interface BaseFormProps<T> {
  data: T;
  onChange: (v: T) => void;
  onSave: () => void;
  saving: boolean;
}

const CompanyInfoForm = ({ data, onChange, onSave, saving }: BaseFormProps<CompanyInfo>) => {
  const handle = (k: keyof CompanyInfo) => (e: React.ChangeEvent<HTMLInputElement>) => onChange({ ...data, [k]: e.target.value });
  const submit = (e: FormEvent) => { e.preventDefault(); onSave(); };
  return (
    <form onSubmit={submit}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}><MuiTextField label="Company Name" value={data.companyName} onChange={handle('companyName')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Website" value={data.website} onChange={handle('website')} fullWidth /></Grid>
        <Grid item xs={12}><MuiTextField label="Company Description" value={data.companyDescription} onChange={handle('companyDescription')} multiline rows={3} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Phone" value={data.phone} onChange={handle('phone')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Email" value={data.email} onChange={handle('email')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Working Hours" value={data.workingHours} onChange={handle('workingHours')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Address" value={data.address} onChange={handle('address')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12}>
          <MuiButton type="submit" variant="contained" disabled={saving}>{saving ? 'Saving...' : 'Save Company Info'}</MuiButton>
        </Grid>
      </Grid>
    </form>
  );
};

const StatisticsForm = ({ data, onChange, onSave, saving }: BaseFormProps<StatisticsInfo>) => {
  const handle = (k: keyof StatisticsInfo) => (e: React.ChangeEvent<HTMLInputElement>) => onChange({ ...data, [k]: e.target.value });
  const submit = (e: FormEvent) => { e.preventDefault(); onSave(); };
  return (
    <form onSubmit={submit}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}><MuiTextField label="Happy Customers" value={data.happyCustomers} onChange={handle('happyCustomers')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Years Experience" value={data.yearsExperience} onChange={handle('yearsExperience')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Delivered Products" value={data.deliveredProducts} onChange={handle('deliveredProducts')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Customer Satisfaction" value={data.customerSatisfaction} onChange={handle('customerSatisfaction')} fullWidth /></Grid>
        <Grid item xs={12}>
          <MuiButton type="submit" variant="contained" disabled={saving}>{saving ? 'Saving...' : 'Save Statistics'}</MuiButton>
        </Grid>
      </Grid>
    </form>
  );
};

const TrustValuesForm = ({ data, onChange, onSave, saving }: BaseFormProps<TrustValuesInfo>) => {
  const handle = (k: keyof TrustValuesInfo) => (e: React.ChangeEvent<HTMLInputElement>) => onChange({ ...data, [k]: e.target.value });
  const submit = (e: FormEvent) => { e.preventDefault(); onSave(); };
  return (
    <form onSubmit={submit}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}><MuiTextField label="Security Title" value={data.securityTitle} onChange={handle('securityTitle')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Security Description" value={data.securityDescription} onChange={handle('securityDescription')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Delivery Title" value={data.deliveryTitle} onChange={handle('deliveryTitle')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Delivery Description" value={data.deliveryDescription} onChange={handle('deliveryDescription')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Quality Title" value={data.qualityTitle} onChange={handle('qualityTitle')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Quality Description" value={data.qualityDescription} onChange={handle('qualityDescription')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12}>
          <MuiButton type="submit" variant="contained" disabled={saving}>{saving ? 'Saving...' : 'Save Trust Values'}</MuiButton>
        </Grid>
      </Grid>
    </form>
  );
};

const ServicesForm = ({ data, onChange, onSave, saving }: BaseFormProps<ServicesInfo>) => {
  const handle = (k: keyof ServicesInfo) => (e: React.ChangeEvent<HTMLInputElement>) => onChange({ ...data, [k]: e.target.value });
  const submit = (e: FormEvent) => { e.preventDefault(); onSave(); };
  return (
    <form onSubmit={submit}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}><MuiTextField label="24/7 Support Title" value={data.support247Title} onChange={handle('support247Title')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="24/7 Support Description" value={data.support247Description} onChange={handle('support247Description')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Corporate Solutions Title" value={data.corporateTitle} onChange={handle('corporateTitle')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Corporate Solutions Description" value={data.corporateDescription} onChange={handle('corporateDescription')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Consulting Title" value={data.consultingTitle} onChange={handle('consultingTitle')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Consulting Description" value={data.consultingDescription} onChange={handle('consultingDescription')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Technical Service Title" value={data.technicalTitle} onChange={handle('technicalTitle')} fullWidth /></Grid>
        <Grid item xs={12} md={6}><MuiTextField label="Technical Service Description" value={data.technicalDescription} onChange={handle('technicalDescription')} multiline rows={2} fullWidth /></Grid>
        <Grid item xs={12}>
          <MuiButton type="submit" variant="contained" disabled={saving}>{saving ? 'Saving...' : 'Save Services'}</MuiButton>
        </Grid>
      </Grid>
    </form>
  );
};

// Placeholder exports for RA compatibility (not used directly)
export const SettingsEdit = () => null;
export const SettingsShow = () => null;
export const SettingsCreate = () => null;