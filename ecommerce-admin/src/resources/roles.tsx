import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  Edit,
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
  Create,
  ArrayInput,
  SimpleFormIterator,
  ReferenceArrayInput,
  CheckboxGroupInput,
  CreateButton
} from 'react-admin';

const RoleFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
  </Filter>
);

const RoleListActions = () => (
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

export const RoleList = () => (
  <List
    filters={<RoleFilter />}
    actions={<RoleListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'name', order: 'ASC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="name" label="Role Name" />
      <TextField source="description" label="Description" />
      <TextField source="permissions" label="Permissions Count" render={(record: any) => 
        record.permissions ? record.permissions.length : 0
      } />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const RoleShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const RoleCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={3} fullWidth />
      <ReferenceArrayInput source="permissionIds" reference="admin/roles/permissions">
        <CheckboxGroupInput optionText="name" optionValue="id" />
      </ReferenceArrayInput>
    </SimpleForm>
  </Create>
);

export const RoleEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" validate={[required()]} fullWidth />
      <TextInput source="description" multiline rows={3} fullWidth />
      <ReferenceArrayInput source="permissionIds" reference="admin/roles/permissions">
        <CheckboxGroupInput optionText="name" optionValue="id" />
      </ReferenceArrayInput>
    </SimpleForm>
  </Edit>
);

export const RoleShow = () => (
  <Show actions={<RoleShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="name" label="Role Name" />
      <TextField source="description" label="Description" />
      <ArrayInput source="permissions" label="Permissions">
        <SimpleFormIterator inline disableAdd disableRemove>
          <TextField source="name" label="Permission" />
          <TextField source="category" label="Category" />
          <TextField source="description" label="Description" />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleShowLayout>
  </Show>
);

const PermissionFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <TextInput source="category" label="Category" />
  </Filter>
);

// Permission management components
export const PermissionList = () => (
  <List
    filters={<PermissionFilter />}
    sort={{ field: 'category', order: 'ASC' }}
    perPage={50}
  >
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" label="Permission Name" />
      <TextField source="category" label="Category" />
      <TextField source="description" label="Description" />
    </Datagrid>
  </List>
);
