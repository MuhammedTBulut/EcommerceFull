import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  BooleanField,
  DateField,
  Show,
  SimpleShowLayout,
  useNotify,
  useRefresh,
  Button,
  DeleteButton,
  BulkDeleteButton,
  TopToolbar,
  ExportButton,
  SearchInput,
  BooleanInput,
  Pagination,
  useRecordContext,
  CreateButton,
  Create,
  SimpleForm,
  TextInput,
  SelectInput,
  required,
  Filter
} from 'react-admin';
import { Card, CardContent, Typography, Box, Chip, Button as MuiButton } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

const TicketFilters = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn placeholder="Search tickets..." />
    <BooleanInput source="isResolved" label="Show resolved only" />
  </Filter>
);

const TicketListActions = () => (
  <TopToolbar>
    <CreateButton />
    <ExportButton />
  </TopToolbar>
);

const TicketBulkActionButtons = () => (
  <>
    <BulkDeleteButton />
  </>
);

const ResolveButton = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();

  const handleResolve = async () => {
    try {
      await fetch(`http://localhost:5095/api/supporttickets/${record.id}/resolve`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`,
          'Content-Type': 'application/json'
        }
      });
      notify('Support ticket marked as resolved', { type: 'success' });
      refresh();
    } catch (error) {
      notify('Error resolving ticket', { type: 'error' });
    }
  };

  if (record?.isResolved) {
    return <Chip icon={<CheckCircleIcon />} label="Resolved" color="success" size="small" />;
  }

  return (
    <MuiButton
      onClick={handleResolve}
      startIcon={<CheckCircleIcon />}
      variant="contained"
      size="small"
      color="primary"
    >
      Mark Resolved
    </MuiButton>
  );
};

export const SupportTicketList = () => (
  <List
    filters={<TicketFilters />}
    actions={<TicketListActions />}
    pagination={<Pagination rowsPerPageOptions={[10, 25, 50, 100]} />}
    perPage={25}
    sort={{ field: 'createdAt', order: 'DESC' }}
  >
    <Datagrid 
      bulkActionButtons={<TicketBulkActionButtons />}
      rowClick="show"
    >
      <TextField source="id" label="ID" />
      <TextField source="subject" label="Subject" />
      <TextField source="userName" label="User" />
      <TextField source="userEmail" label="Email" />
      <BooleanField 
        source="isResolved" 
        label="Resolved"
        TrueIcon={CheckCircleIcon}
        FalseIcon={RadioButtonUncheckedIcon}
      />
      <DateField source="createdAt" label="Created" showTime />
      <ResolveButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

export const SupportTicketShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Support Ticket Details
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Subject:</strong>
              </Typography>
              <TextField source="subject" />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>User Information:</strong>
              </Typography>
              <TextField source="userName" label="Name" />
              <TextField source="userEmail" label="Email" />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Status:</strong>
              </Typography>
              <BooleanField 
                source="isResolved" 
                label="Resolved"
                TrueIcon={CheckCircleIcon}
                FalseIcon={RadioButtonUncheckedIcon}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Message:</strong>
              </Typography>
              <TextField source="message" multiline />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Created:</strong>
              </Typography>
              <DateField source="createdAt" showTime />
            </Box>

            <Box sx={{ mt: 3 }}>
              <ResolveButton />
            </Box>
          </CardContent>
        </Card>
      </SimpleShowLayout>
    </Show>
  );
};

export const SupportTicketCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="subject" label="Konu" validate={[required()]} fullWidth />
      <TextInput source="message" label="Mesaj" multiline rows={5} validate={[required()]} fullWidth />
      <SelectInput 
        source="category" 
        label="Kategori"
        choices={[
          { id: 'Genel', name: 'Genel' },
          { id: 'Teknik', name: 'Teknik' },
          { id: 'Sipariş', name: 'Sipariş' },
          { id: 'Promosyon', name: 'Promosyon' },
          { id: 'Ürün', name: 'Ürün' },
          { id: 'Kargo', name: 'Kargo' },
          { id: 'İade', name: 'İade' }
        ]}
        validate={[required()]}
        defaultValue="Genel"
      />
      <SelectInput 
        source="priority" 
        label="Öncelik"
        choices={[
          { id: 0, name: 'Düşük' },
          { id: 1, name: 'Normal' },
          { id: 2, name: 'Yüksek' },
          { id: 3, name: 'Acil' }
        ]}
        validate={[required()]}
        defaultValue={1}
      />
      <TextInput source="customerEmail" label="Müşteri E-posta" validate={[required()]} fullWidth />
      <TextInput source="customerName" label="Müşteri Adı" validate={[required()]} fullWidth />
    </SimpleForm>
  </Create>
);
