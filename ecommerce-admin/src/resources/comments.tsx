// @ts-nocheck
import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  NumberField,
  DateField,
  Show,
  SimpleShowLayout,
  DeleteButton,
  BulkDeleteButton,
  TopToolbar,
  ExportButton,
  SearchInput,
  Pagination,
  Filter
} from 'react-admin';
import { Card, CardContent, Typography, Box } from '@mui/material';

const CommentFilters = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn placeholder="Search comments..." />
  </Filter>
);

const CommentListActions = () => (
  <TopToolbar>
    <ExportButton />
  </TopToolbar>
);

const CommentBulkActionButtons = () => (
  <>
    <BulkDeleteButton />
  </>
);

export const CommentList = () => (
  <List
    filters={<CommentFilters />}
    actions={<CommentListActions />}
    pagination={<Pagination rowsPerPageOptions={[10, 25, 50, 100]} />}
    perPage={25}
    sort={{ field: 'createdAt', order: 'DESC' }}
  >
    <Datagrid 
      bulkActionButtons={<CommentBulkActionButtons />}
      rowClick="show"
    >
      <TextField source="id" label="ID" />
      <TextField source="productName" label="Product" />
      <TextField source="userName" label="User" />
      <TextField source="userEmail" label="Email" />
      <TextField source="content" label="Comment" />
      <NumberField source="rating" label="Rating" />
      <DateField source="createdAt" label="Created" showTime />
      <DeleteButton />
    </Datagrid>
  </List>
);

export const CommentShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Product Comment Details
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Product:</strong>
              </Typography>
              <TextField source="productName" />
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
                <strong>Rating:</strong>
              </Typography>
              <NumberField source="rating" />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Comment:</strong>
              </Typography>
              <TextField source="content" multiline />
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                <strong>Created:</strong>
              </Typography>
              <DateField source="createdAt" showTime />
            </Box>
          </CardContent>
        </Card>
      </SimpleShowLayout>
    </Show>
  );
};
