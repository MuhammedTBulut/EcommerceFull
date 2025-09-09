import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  NumberField,
  DateField,
  Edit,
  SimpleForm,
  SelectInput,
  Show,
  SimpleShowLayout,
  required,
  useRecordContext,
  useNotify,
  Button,
  useRefresh,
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
  DateInput
} from 'react-admin';
import { Box } from '@mui/material';

const statusChoices = [
  { id: 'Pending', name: 'Pending' },
  { id: 'Confirmed', name: 'Confirmed' },
  { id: 'Shipped', name: 'Shipped' },
  { id: 'Delivered', name: 'Delivered' },
  { id: 'Cancelled', name: 'Cancelled' }
];

const OrderFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <SelectInput source="status" choices={statusChoices} />
    <DateInput source="createdAt_gte" label="From Date" />
    <DateInput source="createdAt_lte" label="To Date" />
  </Filter>
);

const OrderListActions = () => (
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

export const OrderList = () => (
  <List
    filters={<OrderFilter />}
    actions={<OrderListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'createdAt', order: 'DESC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="userName" label="Customer" />
      <DateField source="createdAt" label="Order Date" showTime />
      <NumberField source="total" options={{ style: 'currency', currency: 'USD' }} />
      <TextField source="status" />
      <OrderStatusActions />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const OrderStatusActions: React.FC = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();

  const updateStatus = async (newStatus: string) => {
    try {
      await fetch(`http://localhost:5095/api/orders/${record.id}/status`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}` 
        },
        body: JSON.stringify({ status: newStatus })
      });
      notify(`Order status updated to ${newStatus}`, { type: 'success' });
      refresh();
    } catch {
      notify('Failed to update status', { type: 'error' });
    }
  };

  if (!record) return null;

  return (
    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
      {record.status !== 'Confirmed' && (
        <Button
          label="Confirm"
          onClick={() => updateStatus('Confirmed')}
          size="small"
          variant="outlined"
          color="primary"
        />
      )}
      {record.status !== 'Shipped' && (
        <Button
          label="Ship"
          onClick={() => updateStatus('Shipped')}
          size="small"
          variant="outlined"
          color="secondary"
        />
      )}
      {record.status !== 'Delivered' && (
        <Button
          label="Deliver"
          onClick={() => updateStatus('Delivered')}
          size="small"
          variant="outlined"
          color="success"
        />
      )}
      {record.status !== 'Cancelled' && (
        <Button
          label="Cancel"
          onClick={() => updateStatus('Cancelled')}
          size="small"
          variant="outlined"
          color="error"
        />
      )}
    </Box>
  );
};

const OrderShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const OrderEdit = () => (
  <Edit>
    <SimpleForm>
      <SelectInput source="status" choices={statusChoices} validate={[required()]} />
    </SimpleForm>
  </Edit>
);

export const OrderShow = () => (
  <Show actions={<OrderShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="userName" label="Customer" />
      <DateField source="createdAt" label="Order Date" showTime />
      <NumberField source="total" options={{ style: 'currency', currency: 'USD' }} />
      <TextField source="status" />
      <OrderStatusActions />
    </SimpleShowLayout>
  </Show>
);