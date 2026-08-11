import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Gem, Save } from 'lucide-react'
import { PageHeader, Tabs, FormField, FormSection, Select } from '../../components/ui'
import { useErp } from '../../store/ErpContext'
import { formatINR } from '../../utils/format'

export default function Settings() {
  const { metalRates, toast } = useErp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('Business')

  const SaveBar = () => (
    <div className="flex justify-end mt-6">
      <button className="neo-btn-primary" onClick={() => toast('Settings saved successfully')}><Save size={15} /> Save Settings</button>
    </div>
  )

  return (
    <div>
      <PageHeader title="Settings" subtitle="Business, jewellery, invoice and user configuration" />
      <Tabs tabs={['Business', 'Jewellery', 'Invoice', 'Users & Access']} active={tab} onChange={setTab} />

      <div className="mt-6 max-w-3xl space-y-6">
        {tab === 'Business' && (
          <>
            <FormSection title="Business Information">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 flex items-center justify-center text-white shadow-neo-gold">
                  <Gem size={28} />
                </div>
                <div>
                  <p className="font-display font-bold text-charcoal">Business Logo</p>
                  <button className="neo-btn-ghost !py-1.5 !px-3 text-xs mt-1" onClick={() => toast('Logo upload dialog opened', 'info')}>Change Logo</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Business Name"><input className="neo-input" defaultValue="JSS Jewelers" /></FormField>
                <FormField label="Phone"><input className="neo-input" defaultValue="+91 343 254 8800" /></FormField>
                <FormField label="Address" className="md:col-span-2"><input className="neo-input" defaultValue="City Centre, Durgapur, West Bengal 713216" /></FormField>
                <FormField label="GSTIN"><input className="neo-input" defaultValue="19AABCJ8899Q1ZH" /></FormField>
                <FormField label="Email"><input className="neo-input" defaultValue="contact@jssjewelers.in" /></FormField>
              </div>
            </FormSection>
            <SaveBar />
          </>
        )}

        {tab === 'Jewellery' && (
          <>
            <FormSection title="Metal Rates">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {metalRates.map((r) => (
                  <div key={`${r.metal}-${r.purity}`} className="neo-inset rounded-xl p-3 text-center">
                    <p className="section-label">{r.metal} {r.metal === 'Gold' ? r.purity : ''}</p>
                    <p className="font-bold gold-text mt-0.5">{formatINR(r.rate)}{r.unit}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-charcoal-muted mt-3">Rates are managed from the topbar rate widget and are audit-logged.</p>
            </FormSection>
            <FormSection title="Making, Wastage & Stones">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Default Making Charge (₹/g)"><input type="number" className="neo-input" defaultValue={550} /></FormField>
                <FormField label="Minimum Making Charge (₹)"><input type="number" className="neo-input" defaultValue={1200} /></FormField>
                <FormField label="Default Wastage % — Gold"><input type="number" className="neo-input" defaultValue={6} /></FormField>
                <FormField label="Default Wastage % — Silver"><input type="number" className="neo-input" defaultValue={3} /></FormField>
                <Select label="Stone Pricing Mode" value="Per carat" onChange={() => {}} options={['Per carat', 'Per piece', 'Flat per item']} />
                <FormField label="Exchange Deduction % (default)"><input type="number" className="neo-input" defaultValue={4} /></FormField>
                <FormField label="Buyback Deduction % (default)"><input type="number" className="neo-input" defaultValue={6} /></FormField>
                <Select label="Purity Options" value="24K / 22K / 18K / 925" onChange={() => {}} options={['24K / 22K / 18K / 925', 'Custom list']} />
              </div>
            </FormSection>
            <SaveBar />
          </>
        )}

        {tab === 'Invoice' && (
          <>
            <FormSection title="Invoice Settings">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Invoice Prefix"><input className="neo-input" defaultValue="INV-2026-" /></FormField>
                <FormField label="Next Invoice Number"><input type="number" className="neo-input" defaultValue={1025} /></FormField>
                <Select label="Invoice Template" value="Premium Gold" onChange={() => {}} options={['Premium Gold', 'Classic', 'Minimal']} />
                <Select label="Paper Size" value="A4" onChange={() => {}} options={['A4', 'A5', 'Thermal 80mm']} />
                <FormField label="GST Rate — Jewellery (%)"><input type="number" className="neo-input" defaultValue={3} /></FormField>
                <FormField label="GST Rate — Making Charges (%)"><input type="number" className="neo-input" defaultValue={5} /></FormField>
              </div>
              <FormField label="Terms & Conditions" className="mt-4">
                <textarea className="neo-input min-h-[100px]" defaultValue={'Hallmarked jewellery as per BIS. Exchange within 7 days with original invoice. Making charges are non-refundable. Subject to Durgapur jurisdiction.'} />
              </FormField>
            </FormSection>
            <SaveBar />
          </>
        )}

        {tab === 'Users & Access' && (
          <>
            <FormSection title="Users, Roles & Branches">
              <p className="text-sm text-charcoal-light mb-4">Manage the team, their access levels and branch assignments from the dedicated administration screens.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button className="neo-btn-ghost !py-4 flex-col !gap-1" onClick={() => navigate('/employees')}>
                  <span className="font-semibold">Employees</span>
                  <span className="text-[11px] text-charcoal-muted">10 team members</span>
                </button>
                <button className="neo-btn-ghost !py-4 flex-col !gap-1" onClick={() => navigate('/roles')}>
                  <span className="font-semibold">Roles & Permissions</span>
                  <span className="text-[11px] text-charcoal-muted">7 roles · 15 permissions</span>
                </button>
                <button className="neo-btn-ghost !py-4 flex-col !gap-1" onClick={() => navigate('/branches')}>
                  <span className="font-semibold">Branches</span>
                  <span className="text-[11px] text-charcoal-muted">3 active branches</span>
                </button>
              </div>
            </FormSection>
            <FormSection title="Security">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select label="Two-factor Authentication" value="Required for admins" onChange={() => {}} options={['Required for admins', 'Required for all', 'Optional']} />
                <Select label="Session Timeout" value="30 minutes" onChange={() => {}} options={['15 minutes', '30 minutes', '1 hour', '4 hours']} />
                <Select label="Discount Approval Above" value="₹5,000" onChange={() => {}} options={['₹1,000', '₹5,000', '₹10,000', 'Always']} />
                <Select label="Rate Change Approval" value="Super Admin only" onChange={() => {}} options={['Super Admin only', 'Owner & Super Admin', 'Managers and above']} />
              </div>
            </FormSection>
            <SaveBar />
          </>
        )}
      </div>
    </div>
  )
}
