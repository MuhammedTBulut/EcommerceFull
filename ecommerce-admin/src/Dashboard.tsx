import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, Typography, Grid, Box, Button, CircularProgress, List, ListItem, ListItemText, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Chip } from '@mui/material';
import { Title } from 'react-admin';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { TrendingUp, ShoppingCart, People, AttachMoney, LocalOffer, Category, Inventory, Star } from '@mui/icons-material';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5095/api';

interface SalesSummaryDTO { totalRevenue: number; totalOrders: number; totalCustomers: number; avgOrderValue: number; }
interface DailySalesPointDTO { date: string; revenue: number; orders: number; }
interface TopProductDTO { productId: number; name: string; quantitySold: number; revenue: number; }
interface CategorySalesDTO { categoryName: string; revenue: number; orderCount: number; }
interface AnalyticsOverviewDTO { summary: SalesSummaryDTO; topProducts: TopProductDTO[]; last7Days: DailySalesPointDTO[]; categoryBreakdown: CategorySalesDTO[]; }

export const Dashboard = () => {
  const [analytics, setAnalytics] = useState<AnalyticsOverviewDTO | null>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [recentProducts, setRecentProducts] = useState<any[]>([]);
  const [promotions, setPromotions] = useState<any[]>([]);
  const [heroSections, setHeroSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // Fetch analytics overview
        const analyticsRes = await fetch(`${API_BASE}/analytics/overview`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
        });
        if (analyticsRes.ok) {
          const analyticsData = await analyticsRes.json();
          setAnalytics(analyticsData);
        }

        // Fetch recent orders
        const ordersRes = await fetch(`${API_BASE}/orders/admin/all?page=1&pageSize=5`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
        });
        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setRecentOrders(ordersData.data || []);
        }

        // Fetch recent products
        const productsRes = await fetch(`${API_BASE}/admin/products?page=1&pageSize=5`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
        });
        if (productsRes.ok) {
          const productsData = await productsRes.json();
          setRecentProducts(productsData.data || []);
        }

        // Fetch active promotions
        const promotionsRes = await fetch(`${API_BASE}/promotions?page=1&pageSize=3`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
        });
        if (promotionsRes.ok) {
          const promotionsData = await promotionsRes.json();
          setPromotions(promotionsData.data || []);
        }

        // Fetch hero sections
        const heroRes = await fetch(`${API_BASE}/herosections?page=1&pageSize=3`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
        });
        if (heroRes.ok) {
          const heroData = await heroRes.json();
          setHeroSections(heroData.data || []);
        }

      } catch (error) {
        console.error('Dashboard data fetch error:', error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleOrderStatusUpdate = async (orderId: number, newStatus: string) => {
    try {
      await fetch(`${API_BASE}/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` },
        body: JSON.stringify({ status: newStatus })
      });
      
      // Refresh orders list
      const ordersRes = await fetch(`${API_BASE}/orders/admin/all?page=1&pageSize=5`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
      });
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json();
        setRecentOrders(ordersData.data || []);
      }
    } catch (error) {
      console.error('Status update error:', error);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (loading) return <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>;

  return (
    <>
      <Title title="E-Commerce Admin Dashboard" />
      <Box m={2}>
        {/* Statistics Cards */}
        {analytics && (
          <Grid container spacing={3} mb={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', p: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
                <AttachMoney sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">${analytics.summary.totalRevenue.toFixed(2)}</Typography>
                  <Typography sx={{ opacity: 0.8 }}>Total Revenue</Typography>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', p: 2, background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
                <ShoppingCart sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{analytics.summary.totalOrders}</Typography>
                  <Typography sx={{ opacity: 0.8 }}>Total Orders</Typography>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', p: 2, background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
                <People sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{analytics.summary.totalCustomers}</Typography>
                  <Typography sx={{ opacity: 0.8 }}>Total Customers</Typography>
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', p: 2, background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white' }}>
                <TrendingUp sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">${analytics.summary.avgOrderValue.toFixed(2)}</Typography>
                  <Typography sx={{ opacity: 0.8 }}>Avg Order Value</Typography>
                </Box>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Charts Section */}
        <Grid container spacing={3} mb={3}>
          {/* Sales Trend Chart */}
          <Grid item xs={12} md={8}>
            <Card>
              <CardHeader title="Sales Trend (Last 7 Days)" />
              <CardContent>
                {analytics?.last7Days && (
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={analytics.last7Days}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" stackId="1" stroke="#8884d8" fill="#8884d8" />
                      <Area type="monotone" dataKey="orders" stackId="2" stroke="#82ca9d" fill="#82ca9d" />
                    </AreaChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Top Products Chart */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardHeader title="Top Products" />
              <CardContent>
                {analytics?.topProducts && (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analytics.topProducts.slice(0, 5)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="quantitySold" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Content Management Section */}
        <Grid container spacing={3} mb={3}>
          {/* Recent Orders */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardHeader title="Recent Orders" />
              <CardContent>
                {recentOrders.length > 0 ? (
                  <List>
                    {recentOrders.map((order) => (
                      <ListItem key={order.id} divider>
                        <ListItemText
                          primary={`Order #${order.id} - $${order.totalAmount}`}
                          secondary={`${order.customerName} - ${order.status}`}
                        />
                        <Box>
                          {order.status === 'Pending' && (
                            <Button
                              size="small"
                              variant="contained"
                              color="success"
                              onClick={() => handleOrderStatusUpdate(order.id, 'Confirmed')}
                            >
                              Confirm
                            </Button>
                          )}
                          {order.status === 'Confirmed' && (
                            <Button
                              size="small"
                              variant="contained"
                              color="info"
                              onClick={() => handleOrderStatusUpdate(order.id, 'Shipped')}
                            >
                              Ship
                            </Button>
                          )}
                        </Box>
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography>No recent orders</Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Active Promotions */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardHeader title="Active Promotions" />
              <CardContent>
                {promotions.length > 0 ? (
                  <List>
                    {promotions.map((promo) => (
                      <ListItem key={promo.id} divider>
                        <ListItemText
                          primary={promo.name}
                          secondary={`${promo.discountType} - ${promo.discountValue}${promo.discountType === 'Percentage' ? '%' : '$'}`}
                        />
                        <Chip 
                          label={promo.isActive ? 'Active' : 'Inactive'} 
                          color={promo.isActive ? 'success' : 'default'}
                          size="small"
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography>No active promotions</Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Hero Sections */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardHeader title="Hero Sections" />
              <CardContent>
                {heroSections.length > 0 ? (
                  <List>
                    {heroSections.map((hero) => (
                      <ListItem key={hero.id} divider>
                        <ListItemText
                          primary={hero.title}
                          secondary={hero.subtitle}
                        />
                        <Chip 
                          label={hero.isActive ? 'Active' : 'Inactive'} 
                          color={hero.isActive ? 'success' : 'default'}
                          size="small"
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography>No hero sections</Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Recent Products */}
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardHeader title="Recent Products" />
              <CardContent>
                {recentProducts.length > 0 ? (
                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>ID</TableCell>
                          <TableCell>Name</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Category</TableCell>
                          <TableCell>Stock</TableCell>
                          <TableCell>Status</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {recentProducts.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell>{product.id}</TableCell>
                            <TableCell>{product.name}</TableCell>
                            <TableCell>${product.price}</TableCell>
                            <TableCell>{product.categoryName}</TableCell>
                            <TableCell>{product.stockQuantity}</TableCell>
                            <TableCell>
                              <Chip 
                                label={product.isActive ? 'Active' : 'Inactive'} 
                                color={product.isActive ? 'success' : 'default'}
                                size="small"
                              />
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                ) : (
                  <Typography>No recent products</Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default Dashboard;