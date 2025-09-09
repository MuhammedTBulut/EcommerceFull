import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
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
  NumberField,
  DateField
} from 'react-admin';

const CategoryFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
  </Filter>
);

const CategoryListActions = () => (
  <TopToolbar>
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

export const CategoryList = () => (
  <List
    filters={<CategoryFilter />}
    actions={<CategoryListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'name', order: 'ASC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="name" />
      <NumberField source="productCount" label="Products" />
      <DateField source="createdAt" showTime />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const CategoryShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const CategoryEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={3} fullWidth />
    </SimpleForm>
  </Edit>
);

export const CategoryCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={3} fullWidth />
    </SimpleForm>
  </Create>
);

export const CategoryShow = () => (
  <Show actions={<CategoryShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="description" />
      <NumberField source="productCount" label="Products" />
      <DateField source="createdAt" showTime />
      <DateField source="updatedAt" showTime />
    </SimpleShowLayout>
  </Show>
);