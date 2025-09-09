import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  DateField,
  BooleanField,
  Edit,
  SimpleForm,
  TextInput,
  DateInput,
  BooleanInput,
  SelectInput,
  Show,
  SimpleShowLayout,
  required,
  email,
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
  Create,
  CreateButton
} from 'react-admin';

const UserFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <SelectInput source="role" choices={[
      { id: 'Admin', name: 'Admin' },
      { id: 'Staff', name: 'Staff' },
      { id: 'Support', name: 'Support' },
      { id: 'Customer', name: 'Customer' }
    ]} />
    <BooleanInput source="gender" label="Gender Filter" />
  </Filter>
);

const UserListActions = () => (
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

export const UserList = () => (
  <List
    filters={<UserFilter />}
    actions={<UserListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'fullName', order: 'ASC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="fullName" label="Full Name" />
      <EmailField source="email" />
      <TextField source="roleName" label="Role" />
      <BooleanField source="gender" label="Gender" />
      <DateField source="birthDate" label="Birth Date" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const UserShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const UserCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="fullName" validate={[required()]} fullWidth />
      <TextInput source="email" validate={[required(), email()]} fullWidth />
      <TextInput source="password" type="password" validate={[required()]} fullWidth />
      <SelectInput 
        source="roleId" 
        choices={[
          { id: 1, name: 'Admin' },
          { id: 2, name: 'User' },
        ]}
        validate={[required()]}
      />
      <DateInput source="birthDate" />
      <BooleanInput source="gender" label="Gender (Male/Female)" />
    </SimpleForm>
  </Create>
);

export const UserEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="fullName" validate={[required()]} fullWidth />
      <TextInput source="email" validate={[required(), email()]} fullWidth />
      <TextInput source="password" label="Password (leave empty to keep current)" type="password" fullWidth />
      <SelectInput 
        source="roleId" 
        choices={[
          { id: 1, name: 'Admin' },
          { id: 2, name: 'User' },
        ]}
        validate={[required()]}
      />
      <DateInput source="birthDate" />
      <BooleanInput source="gender" label="Gender (Male/Female)" />
    </SimpleForm>
  </Edit>
);

export const UserShow = () => (
  <Show actions={<UserShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="fullName" label="Full Name" />
      <EmailField source="email" />
      <TextField source="roleName" label="Role" />
      <BooleanField source="gender" label="Gender" />
      <DateField source="birthDate" label="Birth Date" />
      <DateField source="createdAt" showTime />
      <DateField source="updatedAt" showTime />
    </SimpleShowLayout>
  </Show>
);