import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  BooleanField,
  NumberField,
  DateField,
  Create,
  Edit,
  SimpleForm,
  TextInput,
  BooleanInput,
  NumberInput,
  Show,
  SimpleShowLayout,
  ImageField,
  UrlField,
  EditButton,
  ShowButton,
  DeleteButton,
  SelectInput,
  ImageInput,
  useRecordContext,
  FunctionField,
  ChipField,
  TopToolbar,
  ExportButton,
  CreateButton,
  useUpdate,
  useNotify,
  Button,
  useRefresh,
  Filter
} from 'react-admin';
import { Chip, Switch, Box, Typography } from '@mui/material';
import { VisibilityOff, Visibility } from '@mui/icons-material';

// Hero Sections Filters
const HeroSectionFilters = (props: any) => (
  <Filter {...props}>
    <TextInput source="title" label="Başlık" alwaysOn />
    <BooleanInput source="isActive" label="Aktif" />
    <SelectInput 
      source="theme" 
      label="Tema" 
      choices={[
        { id: 'light', name: 'Light' },
        { id: 'dark', name: 'Dark' },
      ]} 
    />
  </Filter>
);

// Custom Active Status Toggle Component
const ActiveToggle = () => {
  const record = useRecordContext();
  const [update] = useUpdate();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleToggle = async () => {
    try {
      await update('heroSections', {
        id: record.id,
        data: { isActive: !record.isActive },
        previousData: record
      });
      notify('Hero section aktiflik durumu güncellendi', { type: 'success' });
      refresh();
    } catch (error) {
      notify('Güncelleme başarısız oldu', { type: 'error' });
    }
  };

  return (
    <Switch
      checked={record.isActive}
      onChange={handleToggle}
      color="primary"
      size="small"
    />
  );
};

// Custom Actions for List
const HeroListActions = () => (
  <TopToolbar>
    <CreateButton />
    <ExportButton />
  </TopToolbar>
);

// Custom Theme Chip
const ThemeChip = () => {
  const record = useRecordContext();
  return (
    <Chip
      label={record.theme || 'dark'}
      color={record.theme === 'light' ? 'primary' : 'default'}
      size="small"
      variant="outlined"
    />
  );
};

// List component
export const HeroSectionList = () => (
  <List actions={<HeroListActions />} filters={<HeroSectionFilters />} perPage={25}>
    <Datagrid optimized>
      <TextField source="id" />
      <TextField source="title" />
      <TextField source="subtitle" />
      <FunctionField
        label="Tema"
        render={() => <ThemeChip />}
      />
      <FunctionField
        label="Aktif"
        render={() => <ActiveToggle />}
      />
      <NumberField source="displayOrder" label="Sıralama" />
      <ChipField 
        source="productId" 
        label="Ürün ID"
        color="primary"
        size="small"
      />
      <DateField source="createdAt" label="Oluşturma" showTime />
      <ShowButton />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

// Show component
export const HeroSectionShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="title" />
      <TextField source="subtitle" />
      <TextField source="description" />
      <TextField source="primaryButtonText" />
      <UrlField source="primaryButtonUrl" />
      <TextField source="secondaryButtonText" />
      <UrlField source="secondaryButtonUrl" />
      <ImageField source="imageUrl" title="Hero Görseli" />
      <ImageField source="mobileImageUrl" title="Mobil Görseli" />
      <TextField source="theme" />
      <BooleanField source="isActive" />
      <NumberField source="displayOrder" />
      <NumberField source="productId" />
      <TextField source="productName" />
      <DateField source="createdAt" showTime />
      <DateField source="updatedAt" showTime />
    </SimpleShowLayout>
  </Show>
);

// Create component
export const HeroSectionCreate = () => (
  <Create>
    <SimpleForm>
      <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
        <Typography variant="h6" gutterBottom>Temel Bilgiler</Typography>
        <TextInput source="title" label="Başlık" fullWidth required />
        <TextInput source="subtitle" label="Alt Başlık" fullWidth />
        <TextInput 
          source="description" 
          label="Açıklama" 
          multiline 
          rows={3} 
          fullWidth 
        />
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Butonlar</Typography>
        <TextInput source="primaryButtonText" label="Ana Buton Metni" />
        <TextInput source="primaryButtonUrl" label="Ana Buton URL'i" />
        <TextInput source="secondaryButtonText" label="İkincil Buton Metni" />
        <TextInput source="secondaryButtonUrl" label="İkincil Buton URL'i" />
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Görsel Ayarları</Typography>
        <TextInput source="imageUrl" label="Ana Görsel URL'i" fullWidth />
        <TextInput source="mobileImageUrl" label="Mobil Görsel URL'i" fullWidth />
        <SelectInput 
          source="theme" 
          label="Tema"
          choices={[
            { id: 'dark', name: 'Koyu' },
            { id: 'light', name: 'Açık' }
          ]}
          defaultValue="dark"
        />
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Diğer Ayarlar</Typography>
        <BooleanInput source="isActive" label="Aktif" defaultValue={true} />
        <NumberInput source="displayOrder" label="Görüntüleme Sırası" defaultValue={1} />
        <NumberInput source="productId" label="İlgili Ürün ID" />
      </Box>
    </SimpleForm>
  </Create>
);

// Edit component
export const HeroSectionEdit = () => (
  <Edit>
    <SimpleForm>
      <Box sx={{ display: 'flex', gap: 2, flexDirection: 'column' }}>
        <Typography variant="h6" gutterBottom>Temel Bilgiler</Typography>
        <TextInput source="title" label="Başlık" fullWidth required />
        <TextInput source="subtitle" label="Alt Başlık" fullWidth />
        <TextInput 
          source="description" 
          label="Açıklama" 
          multiline 
          rows={3} 
          fullWidth 
        />
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Butonlar</Typography>
        <TextInput source="primaryButtonText" label="Ana Buton Metni" />
        <TextInput source="primaryButtonUrl" label="Ana Buton URL'i" />
        <TextInput source="secondaryButtonText" label="İkincil Buton Metni" />
        <TextInput source="secondaryButtonUrl" label="İkincil Buton URL'i" />
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Görsel Ayarları</Typography>
        <TextInput source="imageUrl" label="Ana Görsel URL'i" fullWidth />
        <TextInput source="mobileImageUrl" label="Mobil Görsel URL'i" fullWidth />
        <SelectInput 
          source="theme" 
          label="Tema"
          choices={[
            { id: 'dark', name: 'Koyu' },
            { id: 'light', name: 'Açık' }
          ]}
        />
        
        <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>Diğer Ayarlar</Typography>
        <BooleanInput source="isActive" label="Aktif" />
        <NumberInput source="displayOrder" label="Görüntüleme Sırası" />
        <NumberInput source="productId" label="İlgili Ürün ID" />
      </Box>
    </SimpleForm>
  </Edit>
);
