// @ts-nocheck
import React from 'react';
import { Admin, Resource } from 'react-admin';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';

// Import components
import { UserList, UserEdit, UserShow, UserCreate } from './resources/users';
import { RoleList, RoleEdit, RoleShow, RoleCreate } from './resources/roles';
import { UserActivityList, UserActivityShow } from './resources/userActivities';
import { ProductList, ProductEdit, ProductShow, ProductCreate } from './resources/products';
import { CategoryList, CategoryEdit, CategoryShow, CategoryCreate } from './resources/categories';
import { OrderList, OrderEdit, OrderShow } from './resources/orders';
import { SettingsList } from './resources/settings';
import { Dashboard } from './Dashboard';
import { HeroSectionList, HeroSectionEdit, HeroSectionShow, HeroSectionCreate } from './resources/heroSections';
import { PromotionList, PromotionEdit, PromotionShow, PromotionCreate } from './resources/promotions';
import { AnalyticsList } from './resources/analytics';
import { CommentList, CommentShow } from './resources/comments';
import { SupportTicketList, SupportTicketShow, SupportTicketCreate } from './resources/supportTickets';
import { BannerList, BannerEdit, BannerShow, BannerCreate } from './resources/banners';

// Import icons
import PeopleIcon from '@mui/icons-material/People';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ActivityIcon from '@mui/icons-material/Timeline';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CategoryIcon from '@mui/icons-material/Category';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SettingsIcon from '@mui/icons-material/Settings';
import StarIcon from '@mui/icons-material/Star';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import CommentIcon from '@mui/icons-material/Comment';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import ViewCarouselIcon from '@mui/icons-material/ViewCarousel';

const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    dashboard={Dashboard}
    title="E-Commerce Admin"
  >
    <Resource
      name="users"
      list={UserList}
      edit={UserEdit}
      show={UserShow}
      create={UserCreate}
      icon={PeopleIcon}
      options={{ label: 'Kullanıcılar' }}
    />
    <Resource
      name="roles"
      list={RoleList}
      edit={RoleEdit}
      show={RoleShow}
      create={RoleCreate}
      icon={AdminPanelSettingsIcon}
      options={{ label: 'Roller ve İzinler' }}
    />
    <Resource
      name="useractivities"
      list={UserActivityList}
      show={UserActivityShow}
      icon={ActivityIcon}
      options={{ label: 'Kullanıcı Aktiviteleri' }}
    />
    <Resource
      name="products"
      list={ProductList}
      edit={ProductEdit}
      show={ProductShow}
      create={ProductCreate}
      icon={ShoppingCartIcon}
      options={{ label: 'Ürünler' }}
    />
    <Resource
      name="categories"
      list={CategoryList}
      edit={CategoryEdit}
      show={CategoryShow}
      create={CategoryCreate}
      icon={CategoryIcon}
      options={{ label: 'Kategoriler' }}
    />
    <Resource
      name="orders"
      list={OrderList}
      edit={OrderEdit}
      show={OrderShow}
      icon={ReceiptIcon}
      options={{ label: 'Siparişler' }}
    />

    <Resource
      name="herosections"
      list={HeroSectionList}
      edit={HeroSectionEdit}
      show={HeroSectionShow}
      create={HeroSectionCreate}
      icon={StarIcon}
      options={{ label: 'Hero Bölümleri' }}
    />
    <Resource
      name="promotions"
      list={PromotionList}
      edit={PromotionEdit}
      show={PromotionShow}
      create={PromotionCreate}
      icon={LocalOfferIcon}
      options={{ label: 'Kampanyalar' }}
    />
    <Resource
      name="sitesettings"
      list={SettingsList}
      icon={SettingsIcon}
      options={{ label: 'Site Ayarları' }}
    />
    <Resource
      name="analytics"
      list={AnalyticsList}
      icon={AnalyticsIcon}
      options={{ label: 'Analitik' }}
    />
    <Resource
      name="comments"
      list={CommentList}
      show={CommentShow}
      icon={CommentIcon}
      options={{ label: 'Yorumlar' }}
    />
    <Resource
      name="supporttickets"
      list={SupportTicketList}
      show={SupportTicketShow}
      create={SupportTicketCreate}
      icon={SupportAgentIcon}
      options={{ label: 'Destek Talepleri' }}
    />
    <Resource
      name="banners"
      list={BannerList}
      edit={BannerEdit}
      show={BannerShow}
      create={BannerCreate}
      icon={ViewCarouselIcon}
      options={{ label: 'Anasayfa Bannerları' }}
    />
  </Admin>
);

export default App;
