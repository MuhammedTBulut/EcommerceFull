import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  NumberField,
  DateField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  Show,
  SimpleShowLayout,
  required,
  minValue,
  ReferenceInput,
  SelectInput,
  TopToolbar,
  ListButton,
  EditButton,
  DeleteButton,
  RefreshButton,
  ExportButton,
  BulkDeleteButton,
  BulkExportButton,
  Filter,
  SearchInput
} from 'react-admin';

const ProductFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <ReferenceInput source="categoryId" reference="categories">
      <SelectInput optionText="name" />
    </ReferenceInput>
    <NumberInput source="price_gte" label="Min Price" />
    <NumberInput source="price_lte" label="Max Price" />
    <NumberInput source="stock_gte" label="Min Stock" />
  </Filter>
);

const ProductListActions = () => (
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

export const ProductList = () => (
  <List
    filters={<ProductFilter />}
    actions={<ProductListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'name', order: 'ASC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="name" />
      <NumberField source="price" options={{ style: 'currency', currency: 'USD' }} />
      <NumberField source="stock" />
      <TextField source="categoryName" label="Category" />
      <TextField source="imageUrl" label="Image URL" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const ProductShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const ProductEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={4} fullWidth />
      <NumberInput source="price" validate={[required(), minValue(0)]} />
      <NumberInput source="stock" validate={[required(), minValue(0)]} />
      <ReferenceInput source="categoryId" reference="categories">
        <SelectInput optionText="name" validate={[required()]} />
      </ReferenceInput>
      <TextInput source="imageUrl" label="Image URL" fullWidth />
    </SimpleForm>
  </Edit>
);

export const ProductCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={4} fullWidth />
      <NumberInput source="price" validate={[required(), minValue(0)]} />
      <NumberInput source="stock" validate={[required(), minValue(0)]} />
      <ReferenceInput source="categoryId" reference="categories">
        <SelectInput optionText="name" validate={[required()]} />
      </ReferenceInput>
      <TextInput source="imageUrl" label="Image URL" fullWidth />
    </SimpleForm>
  </Create>
);

export const ProductShow = () => (
  <Show actions={<ProductShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="description" />
      <NumberField source="price" options={{ style: 'currency', currency: 'USD' }} />
      <NumberField source="stock" />
      <TextField source="categoryName" label="Category" />
      <TextField source="imageUrl" label="Image URL" />
      <DateField source="createdAt" showTime />
      <DateField source="updatedAt" showTime />
    </SimpleShowLayout>
  </Show>
);