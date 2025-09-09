import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  BooleanField,
  DateField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  BooleanInput,
  DateInput,
  Show,
  SimpleShowLayout,
  required,
  TopToolbar,
  ListButton,
  EditButton,
  DeleteButton,
  RefreshButton,
  ExportButton,
  BulkDeleteButton,
  BulkExportButton,
  Filter,
  SearchInput,
  NumberInput,
  UrlField,
  CreateButton
} from 'react-admin';

const BannerFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <BooleanInput source="isActive" label="Aktif Bannerlar" />
  </Filter>
);

const BannerListActions = () => (
  <TopToolbar>
    <CreateButton />
    <RefreshButton />
    <ExportButton />
  </TopToolbar>
);

const BulkActionButtons = () => (
  <>
    <BulkExportButton />
    <BulkDeleteButton />
  </>
);

export const BannerList = () => (
  <List
    filters={<BannerFilter />}
    actions={<BannerListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'displayOrder', order: 'ASC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="title" label="Başlık" />
      <TextField source="description" label="Açıklama" />
      <UrlField source="imageUrl" label="Resim URL" />
      <UrlField source="linkUrl" label="Link URL" />
      <TextField source="displayOrder" label="Sıralama" />
      <BooleanField source="isActive" label="Aktif" />
      <DateField source="startDate" label="Başlangıç" />
      <DateField source="endDate" label="Bitiş" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const BannerShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const BannerShow = () => (
  <Show actions={<BannerShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="title" label="Başlık" />
      <TextField source="description" label="Açıklama" />
      <UrlField source="imageUrl" label="Resim URL" />
      <UrlField source="linkUrl" label="Link URL" />
      <TextField source="displayOrder" label="Sıralama" />
      <BooleanField source="isActive" label="Aktif" />
      <DateField source="startDate" label="Başlangıç Tarihi" showTime />
      <DateField source="endDate" label="Bitiş Tarihi" showTime />
      <DateField source="createdAt" label="Oluşturulma" showTime />
    </SimpleShowLayout>
  </Show>
);

export const BannerCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="title" label="Başlık" validate={[required()]} fullWidth />
      <TextInput source="description" label="Açıklama" multiline rows={3} fullWidth />
      <TextInput source="imageUrl" label="Resim URL" validate={[required()]} fullWidth 
        helperText="Banner resmi için URL (örn: /images/banners/banner1.jpg)" />
      <TextInput source="linkUrl" label="Link URL" fullWidth 
        helperText="Banner tıklandığında gidilecek sayfa (örn: /collections/sale)" />
      <NumberInput source="displayOrder" label="Sıralama" validate={[required()]} defaultValue={1} 
        helperText="Küçük sayılar önce gösterilir" />
      <DateInput source="startDate" label="Başlangıç Tarihi" />
      <DateInput source="endDate" label="Bitiş Tarihi" />
      <BooleanInput source="isActive" label="Aktif" defaultValue={true} />
    </SimpleForm>
  </Create>
);

export const BannerEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="title" label="Başlık" validate={[required()]} fullWidth />
      <TextInput source="description" label="Açıklama" multiline rows={3} fullWidth />
      <TextInput source="imageUrl" label="Resim URL" validate={[required()]} fullWidth />
      <TextInput source="linkUrl" label="Link URL" fullWidth />
      <NumberInput source="displayOrder" label="Sıralama" validate={[required()]} />
      <DateInput source="startDate" label="Başlangıç Tarihi" />
      <DateInput source="endDate" label="Bitiş Tarihi" />
      <BooleanInput source="isActive" label="Aktif" />
    </SimpleForm>
  </Edit>
);
