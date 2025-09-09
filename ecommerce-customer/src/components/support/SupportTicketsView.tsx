'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { SupportTicket, CreateSupportTicketData } from '@/types'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { Pagination } from '@/components/ui/Pagination'
import { 
  MessageSquare, 
  Plus, 
  AlertCircle, 
  Clock, 
  CheckCircle, 
  XCircle,
  ChevronDown 
} from 'lucide-react'

const statusConfig = {
  Open: { icon: Clock, color: 'text-blue-600', bg: 'bg-blue-100' },
  InProgress: { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  Resolved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
  Closed: { icon: XCircle, color: 'text-gray-600', bg: 'bg-gray-100' },
}

const priorityConfig = {
  Low: { color: 'text-gray-600', bg: 'bg-gray-100' },
  Medium: { color: 'text-blue-600', bg: 'bg-blue-100' },
  High: { color: 'text-orange-600', bg: 'bg-orange-100' },
  Critical: { color: 'text-red-600', bg: 'bg-red-100' },
}

interface SupportTicketsViewProps {
  showCreateForm?: boolean
  onToggleCreateForm?: () => void
}

export function SupportTicketsView({ showCreateForm = false, onToggleCreateForm }: SupportTicketsViewProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [isCreating, setIsCreating] = useState(showCreateForm)
  const queryClient = useQueryClient()

  const { data, isLoading, error } = useQuery({
    queryKey: ['support-tickets', currentPage],
    queryFn: () => apiClient.getSupportTickets(currentPage, 10),
  })

  const createTicketMutation = useMutation({
    mutationFn: (ticketData: CreateSupportTicketData) => apiClient.createSupportTicket(ticketData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['support-tickets'] })
      setIsCreating(false)
    },
  })

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Hata Oluştu</h2>
          <p className="text-gray-600">Destek biletleri yüklenirken bir hata oluştu.</p>
        </div>
      </div>
    )
  }

  const tickets = data?.tickets || []
  const totalPages = Math.ceil((data?.totalCount || 0) / 10)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Destek Biletlerim</h1>
          <p className="mt-2 text-gray-600">
            Sorularınız ve talepleriniz için destek biletlerinizi yönetin
          </p>
        </div>
        <button
          onClick={() => {
            setIsCreating(!isCreating)
            onToggleCreateForm?.()
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Yeni Bilet Oluştur
        </button>
      </div>

      {/* Create Form */}
      {isCreating && (
        <CreateTicketForm
          onSubmit={(data) => createTicketMutation.mutate(data)}
          onCancel={() => setIsCreating(false)}
          isLoading={createTicketMutation.isPending}
        />
      )}

      {/* Tickets List */}
      {tickets.length === 0 ? (
        <div className="text-center py-12">
          <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Henüz destek biletiniz bulunmuyor
          </h3>
          <p className="text-gray-600 mb-6">
            Sorularınız veya talepleriniz için yeni bir destek bileti oluşturabilirsiniz.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket: SupportTicket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  )
}

function TicketCard({ ticket }: { ticket: SupportTicket }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const StatusIcon = statusConfig[ticket.status].icon
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
      <div 
        className="p-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-medium text-gray-900">
                #{ticket.id} - {ticket.subject}
              </h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig[ticket.status].bg} ${statusConfig[ticket.status].color}`}>
                <StatusIcon className="w-3 h-3 mr-1" />
                {ticket.status}
              </span>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityConfig[ticket.priority].bg} ${priorityConfig[ticket.priority].color}`}>
                {ticket.priority}
              </span>
            </div>
            
            <p className="text-gray-600 mb-3 line-clamp-2">
              {ticket.description}
            </p>
            
            <div className="flex items-center text-sm text-gray-500 gap-4">
              <span>Kategori: {ticket.category}</span>
              <span>Oluşturulma: {new Date(ticket.createdAt).toLocaleDateString('tr-TR')}</span>
              <span>{ticket.replyCount} yanıt</span>
            </div>
          </div>
          
          <ChevronDown 
            className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </div>
      </div>
      
      {isExpanded && (
        <div className="border-t border-gray-200 p-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Açıklama</h4>
              <p className="text-gray-700 whitespace-pre-wrap">{ticket.description}</p>
            </div>
            
            <div className="flex justify-end">
              <a
                href={`/support/tickets/${ticket.id}`}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Detayları Görüntüle
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function CreateTicketForm({ 
  onSubmit, 
  onCancel, 
  isLoading 
}: { 
  onSubmit: (data: CreateSupportTicketData) => void
  onCancel: () => void
  isLoading: boolean 
}) {
  const [formData, setFormData] = useState<CreateSupportTicketData>({
    subject: '',
    description: '',
    category: 'Genel',
    priority: 'Medium',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const categories = [
    'Genel',
    'Sipariş Sorunu',
    'Ödeme Sorunu',
    'Ürün Sorunu',
    'Kargo Sorunu',
    'İade/Değişim',
    'Teknik Destek',
    'Diğer'
  ]

  const priorities = [
    'Low',
    'Medium',
    'High',
    'Critical'
  ]

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Yeni Destek Bileti</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
            Konu *
          </label>
          <input
            type="text"
            id="subject"
            required
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Konuyu kısaca açıklayın"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Kategori *
            </label>
            <select
              id="category"
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-2">
              Öncelik *
            </label>
            <select
              id="priority"
              required
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>
                  {priority === 'Low' ? 'Düşük' : 
                   priority === 'Medium' ? 'Orta' : 
                   priority === 'High' ? 'Yüksek' : 'Kritik'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Açıklama *
          </label>
          <textarea
            id="description"
            required
            rows={6}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="Sorununuzu detaylı bir şekilde açıklayın"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
          >
            İptal
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 transition-colors"
          >
            {isLoading ? 'Oluşturuluyor...' : 'Bilet Oluştur'}
          </button>
        </div>
      </form>
    </div>
  )
}
