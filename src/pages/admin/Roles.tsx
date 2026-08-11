import { Fragment, useState } from 'react'
import { ShieldCheck, Check, X } from 'lucide-react'
import { PageHeader, Tabs } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { permissionDefs } from '../../data/admin'
import type { Role } from '../../types/admin'

const roles: Role[] = ['Super Admin', 'Owner', 'Manager', 'Sales Executive', 'Accountant', 'Inventory Manager', 'Cashier']

export default function Roles() {
  const { rolePermissions, togglePermission, toast } = useErp()
  const [view, setView] = useState('Permission Matrix')
  const modules = [...new Set(permissionDefs.map((p) => p.module))]

  return (
    <div>
      <PageHeader
        title="Roles & Permissions"
        subtitle="Role-based access control — toggle permissions live"
        actions={<button className="neo-btn-primary" onClick={() => toast('Permission changes saved')}>Save Changes</button>}
      />
      <Tabs tabs={['Permission Matrix', 'Role Cards']} active={view} onChange={setView} />

      {view === 'Permission Matrix' ? (
        <div className="neo-card overflow-hidden mt-5">
          <div className="overflow-x-auto">
            <table className="table-premium">
              <thead>
                <tr>
                  <th className="sticky left-0 bg-ivory-50 z-10">Permission</th>
                  {roles.map((r) => <th key={r} className="!text-center">{r}</th>)}
                </tr>
              </thead>
              <tbody>
                {modules.map((mod) => (
                  <Fragment key={mod}>
                    <tr className="!bg-ivory-100/70">
                      <td colSpan={roles.length + 1} className="!py-2 text-[11px] font-bold uppercase tracking-widest text-gold-700">{mod}</td>
                    </tr>
                    {permissionDefs.filter((p) => p.module === mod).map((perm) => (
                      <tr key={perm.key}>
                        <td className="font-medium sticky left-0 bg-ivory-50 z-10">{perm.label}</td>
                        {roles.map((role) => {
                          const allowed = rolePermissions[role].includes(perm.key)
                          const locked = role === 'Super Admin'
                          return (
                            <td key={role} className="text-center">
                              <button
                                disabled={locked}
                                onClick={() => togglePermission(role, perm.key)}
                                className={`w-8 h-8 rounded-lg inline-flex items-center justify-center transition-all ${
                                  allowed ? 'bg-emerald-50 text-emerald-600 shadow-neo-sm' : 'bg-ivory-100 text-red-300 shadow-neo-inset'
                                } ${locked ? 'opacity-60 cursor-not-allowed' : 'hover:scale-110'}`}
                                title={locked ? 'Super Admin always has full access' : `Toggle for ${role}`}
                              >
                                {allowed ? <Check size={15} /> : <X size={14} />}
                              </button>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-5">
          {roles.map((role) => {
            const allowed = permissionDefs.filter((p) => rolePermissions[role].includes(p.key))
            const denied = permissionDefs.filter((p) => !rolePermissions[role].includes(p.key))
            return (
              <div key={role} className="neo-card p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center shadow-neo-sm"><ShieldCheck size={19} /></div>
                  <div>
                    <h3 className="font-semibold text-charcoal">{role}</h3>
                    <p className="text-[11px] text-charcoal-muted">{allowed.length} of {permissionDefs.length} permissions</p>
                  </div>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-600 mb-1.5">Allowed</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {allowed.map((p) => <span key={p.key} className="text-[11px] bg-emerald-50 text-emerald-700 rounded-md px-2 py-0.5 font-medium">{p.label}</span>)}
                  {allowed.length === 0 && <span className="text-xs text-charcoal-muted">None</span>}
                </div>
                {denied.length > 0 && (
                  <>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-red-500 mb-1.5">Not Allowed</p>
                    <div className="flex flex-wrap gap-1.5">
                      {denied.map((p) => <span key={p.key} className="text-[11px] bg-red-50 text-red-600 rounded-md px-2 py-0.5 font-medium">{p.label}</span>)}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
