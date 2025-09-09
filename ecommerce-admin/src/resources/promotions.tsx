import React from 'react';
import {
  List,
  Datagrid,
  TextField,
  NumberField,
  DateField,
  BooleanField,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  DateInput,
  BooleanInput,
  Show,
  SimpleShowLayout,
  required,
  minValue,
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
  SelectInput,
  FunctionField,
  CreateButton
} from 'react-admin';

const PromotionFilter = (props: any) => (
  <Filter {...props}>
    <SearchInput source="q" alwaysOn />
    <BooleanInput source="isActive" label="Aktif Kampanyalar" />
    <SelectInput source="type" label="İndirim Türü" choices={[
      { id: 0, name: 'Yüzde İndirim' },
      { id: 1, name: 'Sabit Tutar İndirim' }
    ]} />
    <SelectInput source="status" label="Durum" choices={[
      { id: 0, name: 'Taslak' },
      { id: 1, name: 'Aktif' },
      { id: 2, name: 'Süresi Dolmuş' },
      { id: 3, name: 'Devre Dışı' }
    ]} />
  </Filter>
);

const PromotionListActions = () => (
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

export const PromotionList = () => (
  <List
    filters={<PromotionFilter />}
    actions={<PromotionListActions />}
    bulkActionButtons={<BulkActionButtons />}
    sort={{ field: 'createdAt', order: 'DESC' }}
    perPage={25}
  >
    <Datagrid rowClick="show" bulkActionButtons={<BulkActionButtons />}>
      <TextField source="id" />
      <TextField source="name" label="Kampanya Adı" />
      <FunctionField 
        label="İndirim Kodu" 
        render={(record: any) => (
          <span style={{ 
            fontFamily: 'monospace', 
            backgroundColor: '#f5f5f5', 
            padding: '2px 8px', 
            borderRadius: '4px',
            fontWeight: 'bold',
            color: '#2196f3'
          }}>
            {record.code}
          </span>
        )}
      />
      <FunctionField 
        label="İndirim Türü" 
        render={(record: any) => record.type === 0 ? `%${record.value}` : `${record.value} TL`} 
      />
      <NumberField source="minimumOrderAmount" label="Min. Sipariş (TL)" />
      <FunctionField 
        label="Kullanım" 
        render={(record: any) => `${record.usedCount}/${record.maxUsageCount}`} 
      />
      <FunctionField 
        label="Durum" 
        render={(record: any) => {
          const statusMap = { 0: 'Taslak', 1: 'Aktif', 2: 'Süresi Dolmuş', 3: 'Devre Dışı' };
          const statusColors = { 0: '#9e9e9e', 1: '#4caf50', 2: '#f44336', 3: '#ff9800' };
          const status = statusMap[record.status as keyof typeof statusMap] || 'Bilinmiyor';
          const color = statusColors[record.status as keyof typeof statusColors] || '#000';
          return (
            <span style={{ 
              color: color, 
              fontWeight: 'bold',
              padding: '2px 8px',
              borderRadius: '12px',
              backgroundColor: `${color}20`,
              fontSize: '0.8em'
            }}>
              {status}
            </span>
          );
        }} 
      />
      <BooleanField source="isActive" label="Aktif" />
      <DateField source="startDate" label="Başlangıç" />
      <DateField source="endDate" label="Bitiş" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);

const PromotionShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
    <DeleteButton />
  </TopToolbar>
);

export const PromotionShow = () => (
  <Show actions={<PromotionShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="name" label="Kampanya Adı" />
      <TextField source="description" label="Açıklama" />
      <TextField source="code" label="İndirim Kodu" />
      <FunctionField 
        label="İndirim Türü" 
        render={(record: any) => record.type === 0 ? 'Yüzde İndirim' : 'Sabit Tutar İndirim'} 
      />
      <NumberField source="value" label="İndirim Değeri" />
      <NumberField source="minimumOrderAmount" label="Minimum Sipariş Tutarı (TL)" />
      <NumberField source="maxUsageCount" label="Maksimum Kullanım Sayısı" />
      <NumberField source="usedCount" label="Kullanılan Sayı" />
      <FunctionField 
        label="Durum" 
        render={(record: any) => {
          const statusMap = { 0: 'Taslak', 1: 'Aktif', 2: 'Süresi Dolmuş', 3: 'Devre Dışı' };
          return statusMap[record.status as keyof typeof statusMap] || 'Bilinmiyor';
        }} 
      />
      <BooleanField source="isActive" label="Aktif" />
      <DateField source="startDate" label="Başlangıç Tarihi" showTime />
      <DateField source="endDate" label="Bitiş Tarihi" showTime />
      <DateField source="createdAt" label="Oluşturulma" showTime />
    </SimpleShowLayout>
  </Show>
);

export const PromotionCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" label="Kampanya Adı" validate={[required()]} fullWidth />
      <TextInput source="description" label="Açıklama" multiline rows={3} fullWidth />
      <TextInput 
        source="code" 
        label="İndirim Kodu" 
        validate={[required()]} 
        helperText="Benzersiz indirim kodu (örn: YAZ2025, HOSGELDIN50)" 
        style={{ textTransform: 'uppercase' }}
      />
      <SelectInput 
        source="type" 
        label="İndirim Türü" 
        choices={[
          { id: 0, name: 'Yüzde İndirim (%)' },
          { id: 1, name: 'Sabit Tutar İndirim (TL)' }
        ]} 
        validate={[required()]}
        defaultValue={0}
      />
      <NumberInput 
        source="value" 
        label="İndirim Değeri" 
        validate={[required(), minValue(0)]} 
        helperText="Yüzde indirimlerde 1-100 arası, tutar indirimlerde TL cinsinden değer"
      />
      <NumberInput 
        source="minimumOrderAmount" 
        label="Minimum Sipariş Tutarı (TL)" 
        validate={[minValue(0)]} 
        defaultValue={0}
        helperText="Bu tutarın üzerindeki siparişlerde indirim uygulanır"
      />
      <NumberInput 
        source="maxUsageCount" 
        label="Maksimum Kullanım Sayısı" 
        validate={[minValue(1)]} 
        defaultValue={100}
        helperText="Bu indirim kodunun toplam kaç kez kullanılabileceği"
      />
      <DateInput source="startDate" label="Başlangıç Tarihi" validate={[required()]} />
      <DateInput source="endDate" label="Bitiş Tarihi" validate={[required()]} />
      <SelectInput 
        source="status" 
        label="Durum" 
        choices={[
          { id: 0, name: 'Taslak' },
          { id: 1, name: 'Aktif' }
        ]} 
        defaultValue={1}
      />
      <BooleanInput source="isActive" label="Aktif" defaultValue={true} />
    </SimpleForm>
  </Create>
);

export const PromotionEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" label="Kampanya Adı" validate={[required()]} fullWidth />
      <TextInput source="description" label="Açıklama" multiline rows={3} fullWidth />
      <TextInput 
        source="code" 
        label="İndirim Kodu" 
        validate={[required()]} 
        helperText="Benzersiz indirim kodu (düzenleme sonrası değişiklik önerilmez)"
        style={{ textTransform: 'uppercase' }}
      />
      <SelectInput 
        source="type" 
        label="İndirim Türü" 
        choices={[
          { id: 0, name: 'Yüzde İndirim (%)' },
          { id: 1, name: 'Sabit Tutar İndirim (TL)' }
        ]} 
        validate={[required()]}
      />
      <NumberInput 
        source="value" 
        label="İndirim Değeri" 
        validate={[required(), minValue(0)]} 
        helperText="Yüzde indirimlerde 1-100 arası, tutar indirimlerde TL cinsinden değer"
      />
      <NumberInput 
        source="minimumOrderAmount" 
        label="Minimum Sipariş Tutarı (TL)" 
        validate={[minValue(0)]}
        helperText="Bu tutarın üzerindeki siparişlerde indirim uygulanır"
      />
      <NumberInput 
        source="maxUsageCount" 
        label="Maksimum Kullanım Sayısı" 
        validate={[minValue(1)]}
        helperText="Bu indirim kodunun toplam kaç kez kullanılabileceği"
      />
      <NumberInput source="usedCount" label="Kullanılan Sayı" disabled />
      <DateInput source="startDate" label="Başlangıç Tarihi" validate={[required()]} />
      <DateInput source="endDate" label="Bitiş Tarihi" validate={[required()]} />
      <SelectInput 
        source="status" 
        label="Durum" 
        choices={[
          { id: 0, name: 'Taslak' },
          { id: 1, name: 'Aktif' },
          { id: 2, name: 'Süresi Dolmuş' },
          { id: 3, name: 'Devre Dışı' }
        ]} 
      />
      <BooleanInput source="isActive" label="Aktif" />
    </SimpleForm>
  </Edit>
);
