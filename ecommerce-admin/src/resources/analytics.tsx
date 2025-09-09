import React, { useEffect, useState } from 'react';
import { Card, CardContent, Grid, Typography, CircularProgress } from '@mui/material';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5095/api';

interface SalesSummaryDTO { totalRevenue: number; totalOrders: number; totalCustomers: number; avgOrderValue: number; }
interface DailySalesPointDTO { date: string; revenue: number; orders: number; }
interface TopProductDTO { productId: number; name: string; quantitySold: number; revenue: number; }
interface AnalyticsOverviewDTO { summary: SalesSummaryDTO; topProducts: TopProductDTO[]; last7Days: DailySalesPointDTO[]; }

export const AnalyticsList = () => <AnalyticsDashboard />;

export const AnalyticsDashboard = () => {
  const [data, setData] = useState<AnalyticsOverviewDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/analytics/overview`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
        });
        if (res.ok) {
          const json = await res.json();
            setData(json);
        }
      } finally { setLoading(false); }
    })();
  }, []);

  if (loading) return <CircularProgress />;
  if (!data) return <Typography>No analytics data.</Typography>;

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={3}>
        <Card><CardContent><Typography variant="h6">Revenue</Typography><Typography variant="h5">${data.summary.totalRevenue.toFixed(2)}</Typography></CardContent></Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card><CardContent><Typography variant="h6">Orders</Typography><Typography variant="h5">{data.summary.totalOrders}</Typography></CardContent></Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card><CardContent><Typography variant="h6">Customers</Typography><Typography variant="h5">{data.summary.totalCustomers}</Typography></CardContent></Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card><CardContent><Typography variant="h6">Avg Order</Typography><Typography variant="h5">${data.summary.avgOrderValue.toFixed(2)}</Typography></CardContent></Card>
      </Grid>
    </Grid>
  );
};

export {};
