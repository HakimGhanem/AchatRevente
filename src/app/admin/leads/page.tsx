import { prisma } from '@/lib/prisma'
import { formatDate, LEAD_STATUS_LABELS, CHANNEL_LABELS } from '@/lib/utils'

async function getLeads() {
  return prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      vehicle: {
        select: { title: true, slug: true },
      },
    },
  })
}

const statusColors: Record<string, string> = {
  new: 'bg-primary-100 text-primary-700',
  replied: 'bg-dark-100 text-dark-600',
  archived: 'bg-dark-200 text-dark-500',
}

export default async function AdminLeadsPage() {
  const leads = await getLeads()

  return (
    <div className="min-h-screen bg-dark-50">
      {/* Header */}
      <div className="bg-white border-b border-dark-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="font-display text-2xl font-bold text-dark-900">
            Leads
          </h1>
          <p className="text-dark-500 mt-1">{leads.length} lead(s)</p>
        </div>
      </div>

      {/* List */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {leads.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="divide-y divide-dark-100">
              {leads.map((lead) => (
                <div key={lead.id} className="p-4 hover:bg-dark-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-dark-900">{lead.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[lead.status]}`}>
                          {LEAD_STATUS_LABELS[lead.status]}
                        </span>
                      </div>
                      <p className="text-sm text-dark-500">{lead.email}</p>
                      {lead.phone && <p className="text-sm text-dark-500">{lead.phone}</p>}
                      {lead.vehicle && (
                        <p className="text-sm text-primary-600 mt-1">
                          Véhicule : {lead.vehicle.title}
                        </p>
                      )}
                      <p className="text-sm text-dark-600 mt-2 line-clamp-2">{lead.message}</p>
                    </div>
                    <div className="text-right text-sm text-dark-400 flex-shrink-0">
                      <p>{formatDate(lead.createdAt)}</p>
                      <p className="mt-1">{CHANNEL_LABELS[lead.channel]}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl">
            <p className="text-dark-500">Aucun lead pour le moment</p>
          </div>
        )}
      </div>
    </div>
  )
}

