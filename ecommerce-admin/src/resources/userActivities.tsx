import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  DateField,
  Edit,
  SimpleForm,
  TextInput,
  SelectInput,
  Show,
  SimpleShowLayout,
  required,
  TopToolbar,
  ListButton,
  EditButton,
  DeleteButton,
  RefreshButton,
  ExportButton,
  Filter,
  SearchInput,
  Create,
  ArrayInput,
  SimpleFormIterator,
  useRecordContext,
  useDataProvider,
  useNotify,
  useRefresh,
  Button,
  FunctionField,
  BooleanInput
} from 'react-admin';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';

const UserActivityFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <SelectInput source="activityType" choices={[
      { id: 'Login', name: 'Login' },
      { id: 'Logout', name: 'Logout' },
      { id: 'ProductView', name: 'Product View' },
      { id: 'ProductPurchase', name: 'Product Purchase' },
      { id: 'CartAdd', name: 'Cart Add' },
      { id: 'CartRemove', name: 'Cart Remove' },
      { id: 'OrderCreate', name: 'Order Create' },
      { id: 'OrderCancel', name: 'Order Cancel' },
      { id: 'TicketCreate', name: 'Ticket Create' },
      { id: 'TicketReply', name: 'Ticket Reply' },
      { id: 'ProfileUpdate', name: 'Profile Update' }
    ]} />
    <TextInput source="userId" label="User ID" />
  </Filter>
);

const UserActivityListActions = () => (
  <TopToolbar>
    <RefreshButton />
    <ExportButton />
  </TopToolbar>
);

const ActivityTypeChip = ({ activityType }: { activityType: string }) => {
  const getColor = (type: string) => {
    switch (type) {
      case 'Login': case 'Logout': return 'primary';
      case 'ProductView': return 'info';
      case 'ProductPurchase': case 'OrderCreate': return 'success';
      case 'CartAdd': case 'CartRemove': return 'secondary';
      case 'OrderCancel': return 'error';
      case 'TicketCreate': case 'TicketReply': return 'warning';
      case 'ProfileUpdate': return 'default';
      default: return 'default';
    }
  };

  return <Chip label={activityType} color={getColor(activityType)} size="small" />;
};

export const UserActivityList = () => (
  <List
    filters={<UserActivityFilter />}
    actions={<UserActivityListActions />}
    sort={{ field: 'createdAt', order: 'DESC' }}
    perPage={50}
  >
    <Datagrid>
      <TextField source="id" />
      <TextField source="userName" label="User" />
      <FunctionField 
        source="activityType" 
        label="Activity Type"
        render={(record: any) => <ActivityTypeChip activityType={record.activityType} />}
      />
      <TextField source="description" label="Description" />
      <TextField source="ipAddress" label="IP Address" />
      <DateField source="createdAt" label="Date" showTime />
    </Datagrid>
  </List>
);

export const UserActivityShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="userName" label="User Name" />
      <TextField source="activityType" label="Activity Type" />
      <TextField source="description" label="Description" />
      <TextField source="ipAddress" label="IP Address" />
      <TextField source="userAgent" label="User Agent" />
      <DateField source="createdAt" label="Date & Time" showTime />
      <TextField source="metadata" label="Metadata" />
    </SimpleShowLayout>
  </Show>
);
