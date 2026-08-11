import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Product, MetalRate } from '../types/jewellery'
import type { Customer, FollowUp } from '../types/customer'
import type { Invoice, Payment, SalesReturn } from '../types/sales'
import type { StockLedgerEntry, StockTransfer, StockOutReason } from '../types/inventory'
import type { Supplier, Purchase, PurchaseOrder, PurchaseReturn } from '../types/purchase'
import type { RepairTicket, Exchange, Buyback, CustomOrder, RepairStatus } from '../types/services'
import type { Employee, Branch, AuditLog, AppNotification, Expense, Role } from '../types/admin'
import { initialProducts } from '../data/products'
import { initialCustomers, followUps as initialFollowUps } from '../data/customers'
import { initialInvoices, initialPayments, initialSalesReturns } from '../data/invoices'
import { initialStockLedger, initialTransfers } from '../data/inventory'
import { initialSuppliers, initialPurchases, initialPurchaseOrders, initialPurchaseReturns } from '../data/suppliers'
import { initialRepairs, initialExchanges, initialBuybacks, initialCustomOrders } from '../data/services'
import { initialEmployees, initialBranches, initialAuditLogs, initialNotifications, initialExpenses, defaultRolePermissions } from '../data/admin'
import { initialMetalRates } from '../data/metalRates'
import { genId } from '../utils/format'

export interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

interface ErpState {
  products: Product[]
  customers: Customer[]
  invoices: Invoice[]
  payments: Payment[]
  salesReturns: SalesReturn[]
  stockLedger: StockLedgerEntry[]
  transfers: StockTransfer[]
  suppliers: Supplier[]
  purchases: Purchase[]
  purchaseOrders: PurchaseOrder[]
  purchaseReturns: PurchaseReturn[]
  repairs: RepairTicket[]
  exchanges: Exchange[]
  buybacks: Buyback[]
  customOrders: CustomOrder[]
  employees: Employee[]
  branches: Branch[]
  auditLogs: AuditLog[]
  notifications: AppNotification[]
  expenses: Expense[]
  followUps: FollowUp[]
  metalRates: MetalRate[]
  ratesUpdatedAt: string
  rolePermissions: Record<Role, string[]>
  currentBranch: string
  toasts: Toast[]
}

interface ErpActions {
  toast: (message: string, type?: Toast['type']) => void
  dismissToast: (id: number) => void
  setCurrentBranch: (b: string) => void
  addProduct: (p: Product) => void
  stockIn: (productId: string, qty: number, reference: string, user?: string) => void
  stockOut: (productId: string, qty: number, reason: StockOutReason, reference: string, user?: string) => void
  addTransfer: (t: Omit<StockTransfer, 'id'>) => void
  addCustomer: (c: Customer) => void
  createInvoice: (inv: Invoice) => void
  recordPayment: (p: Omit<Payment, 'id'>) => void
  addRepair: (r: RepairTicket) => void
  updateRepairStatus: (id: string, status: RepairStatus) => void
  addRepairNote: (id: string, note: string) => void
  addExchange: (e: Exchange) => void
  addBuyback: (b: Buyback) => void
  updateCustomOrderStatus: (id: string, status: CustomOrder['status']) => void
  updateMetalRate: (purity: string, metal: string, newRate: number) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  addFollowUp: (f: FollowUp) => void
  updateFollowUpStatus: (id: string, status: FollowUp['status']) => void
  togglePermission: (role: Role, key: string) => void
  addExpense: (e: Expense) => void
  addAudit: (log: Omit<AuditLog, 'id' | 'date' | 'time'>) => void
  addNotification: (n: Omit<AppNotification, 'id' | 'time' | 'read'>) => void
  addSalesReturn: (r: SalesReturn) => void
  addPurchase: (p: Purchase) => void
  addPurchaseReturn: (r: PurchaseReturn) => void
  addSupplier: (s: Supplier) => void
}

const ErpContext = createContext<(ErpState & ErpActions) | null>(null)

let toastId = 0

export function ErpProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(initialProducts)
  const [customers, setCustomers] = useState(initialCustomers)
  const [invoices, setInvoices] = useState(initialInvoices)
  const [payments, setPayments] = useState(initialPayments)
  const [salesReturns, setSalesReturns] = useState(initialSalesReturns)
  const [stockLedger, setStockLedger] = useState(initialStockLedger)
  const [transfers, setTransfers] = useState(initialTransfers)
  const [suppliers, setSuppliers] = useState(initialSuppliers)
  const [purchases, setPurchases] = useState(initialPurchases)
  const [purchaseOrders] = useState(initialPurchaseOrders)
  const [purchaseReturns, setPurchaseReturns] = useState(initialPurchaseReturns)
  const [repairs, setRepairs] = useState(initialRepairs)
  const [exchanges, setExchanges] = useState(initialExchanges)
  const [buybacks, setBuybacks] = useState(initialBuybacks)
  const [customOrders, setCustomOrders] = useState(initialCustomOrders)
  const [employees] = useState(initialEmployees)
  const [branches] = useState(initialBranches)
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs)
  const [notifications, setNotifications] = useState(initialNotifications)
  const [expenses, setExpenses] = useState(initialExpenses)
  const [followUpsState, setFollowUps] = useState(initialFollowUps)
  const [metalRates, setMetalRates] = useState(initialMetalRates)
  const [ratesUpdatedAt, setRatesUpdatedAt] = useState('2026-08-11T10:32:00')
  const [rolePermissions, setRolePermissions] = useState(defaultRolePermissions)
  const [currentBranch, setCurrentBranch] = useState('All Branches')
  const [toasts, setToasts] = useState<Toast[]>([])

  // Latest-state refs so action callbacks can read current data without
  // putting side effects inside React state updaters (StrictMode-safe).
  const productsRef = useRef(products)
  productsRef.current = products
  const metalRatesRef = useRef(metalRates)
  metalRatesRef.current = metalRates
  const repairsRef = useRef(repairs)
  repairsRef.current = repairs

  const toast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = ++toastId
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }, [])

  const addAudit = useCallback((log: Omit<AuditLog, 'id' | 'date' | 'time'>) => {
    const now = new Date()
    setAuditLogs((prev) => [
      {
        ...log,
        id: genId('AUD'),
        date: now.toISOString().slice(0, 10),
        time: now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }),
      },
      ...prev,
    ])
  }, [])

  const addNotification = useCallback((n: Omit<AppNotification, 'id' | 'time' | 'read'>) => {
    setNotifications((prev) => [{ ...n, id: genId('NTF'), time: new Date().toISOString(), read: false }, ...prev])
  }, [])

  const applyStockChange = useCallback(
    (productId: string, delta: number, type: StockLedgerEntry['type'], reference: string, user: string, reason?: string) => {
      const prod = productsRef.current.find((p) => p.id === productId)
      if (!prod) return
      const newQty = Math.max(0, prod.stockQuantity + delta)
      setProducts((prev) =>
        prev.map((p) =>
          p.id === productId
            ? { ...p, stockQuantity: newQty, status: newQty === 0 ? 'Out of Stock' : newQty <= 3 ? 'Low Stock' : 'In Stock' }
            : p,
        ),
      )
      setStockLedger((prevLedger) => [
        {
          id: genId('LED'),
          date: new Date().toISOString(),
          productId,
          productName: prod.name,
          sku: prod.sku,
          opening: prod.stockQuantity,
          stockIn: delta > 0 ? delta : 0,
          stockOut: delta < 0 ? -delta : 0,
          current: newQty,
          grossWeight: prod.grossWeight * newQty,
          netWeight: prod.netWeight * newQty,
          value: prod.sellingPrice * newQty,
          reference,
          user,
          type,
          reason,
          branch: prod.branch,
        },
        ...prevLedger,
      ])
      if (newQty <= 3) {
        addNotification({
          type: 'Low Stock',
          title: 'Low stock alert',
          message: `${prod.name} (${prod.sku}) is down to ${newQty} units.`,
          severity: 'warning',
        })
      }
    },
    [addNotification],
  )

  const stockIn = useCallback(
    (productId: string, qty: number, reference: string, user = 'Rajesh Verma') => {
      applyStockChange(productId, qty, 'Stock In', reference, user)
      addAudit({ user, role: 'Inventory Manager', action: 'Stock Adjustment', module: 'Inventory', detail: `Stock in +${qty} units (${reference})`, severity: 'Info' })
      toast('Stock updated successfully')
    },
    [applyStockChange, addAudit, toast],
  )

  const stockOut = useCallback(
    (productId: string, qty: number, reason: StockOutReason, reference: string, user = 'Rajesh Verma') => {
      applyStockChange(productId, -qty, 'Stock Out', reference, user, reason)
      addAudit({ user, role: 'Inventory Manager', action: 'Stock Adjustment', module: 'Inventory', detail: `Stock out −${qty} units — ${reason} (${reference})`, severity: 'Info' })
      toast('Stock updated successfully')
    },
    [applyStockChange, addAudit, toast],
  )

  const addProduct = useCallback(
    (p: Product) => {
      setProducts((prev) => [p, ...prev])
      addAudit({ user: 'Rajesh Verma', role: 'Inventory Manager', action: 'Created Product', module: 'Products', detail: `${p.name} (${p.sku}) added to catalogue`, severity: 'Info' })
      toast('Product created successfully')
    },
    [addAudit, toast],
  )

  const addCustomer = useCallback(
    (c: Customer) => {
      setCustomers((prev) => [c, ...prev])
      addNotification({ type: 'New Customer', title: 'New customer added', message: `${c.name} registered at ${c.branch} branch.`, severity: 'info' })
      addAudit({ user: 'Amit Kumar', role: 'Sales Executive', action: 'Customer Change', module: 'CRM', detail: `New customer ${c.name} (${c.id}) added`, severity: 'Info' })
      toast('Customer added successfully')
    },
    [addAudit, addNotification, toast],
  )

  const createInvoice = useCallback(
    (inv: Invoice) => {
      setInvoices((prev) => [inv, ...prev])
      // Deduct stock for each item
      inv.items.forEach((item) => {
        applyStockChange(item.productId, -item.qty, 'Stock Out', inv.invoiceNumber, inv.employee, 'Sale')
      })
      // Update sold counts & revenue on products
      setProducts((prev) =>
        prev.map((p) => {
          const item = inv.items.find((i) => i.productId === p.id)
          if (!item) return p
          return {
            ...p,
            soldCount: p.soldCount + item.qty,
            revenue: p.revenue + item.total,
            profit: p.profit + Math.round(item.total * 0.16),
            lastSold: inv.date.slice(0, 10),
          }
        }),
      )
      // Update customer stats
      setCustomers((prev) =>
        prev.map((c) => {
          if (c.id !== inv.customerId) return c
          return {
            ...c,
            orders: c.orders + 1,
            totalPurchases: c.totalPurchases + inv.total,
            totalSpending: c.totalSpending + inv.total,
            outstanding: c.outstanding + inv.due,
            loyaltyPoints: c.loyaltyPoints + Math.floor(inv.total / 100),
            lastPurchase: inv.date.slice(0, 10),
            segment: c.totalSpending + inv.total > 400000 ? 'High Value' : 'Returning',
          }
        }),
      )
      if (inv.paid > 0) {
        setPayments((prev) => [
          {
            id: genId('PAY'),
            date: inv.date,
            invoiceNumber: inv.invoiceNumber,
            customerName: inv.customerName,
            amount: inv.paid,
            method: inv.paymentMethod,
            reference: `${inv.paymentMethod.toUpperCase()}/${Math.floor(100000 + Math.random() * 899999)}`,
            branch: inv.branch,
            receivedBy: inv.employee,
          },
          ...prev,
        ])
      }
      addNotification({ type: 'New Order', title: 'New invoice generated', message: `${inv.invoiceNumber} — ${inv.customerName} — ₹${inv.total.toLocaleString('en-IN')}`, severity: 'success' })
      addAudit({ user: inv.employee, role: 'Sales Executive', action: 'Created Invoice', module: 'Sales', detail: `${inv.invoiceNumber} for ${inv.customerName} — ₹${inv.total.toLocaleString('en-IN')}`, severity: 'Info' })
    },
    [applyStockChange, addAudit, addNotification],
  )

  const recordPayment = useCallback(
    (p: Omit<Payment, 'id'>) => {
      setPayments((prev) => [{ ...p, id: genId('PAY') }, ...prev])
      setInvoices((prev) =>
        prev.map((inv) => {
          if (inv.invoiceNumber !== p.invoiceNumber) return inv
          const paid = inv.paid + p.amount
          const due = Math.max(0, inv.total - paid)
          return { ...inv, paid, due, status: due === 0 ? 'Paid' : 'Partial' }
        }),
      )
      setCustomers((prev) =>
        prev.map((c) => (c.name === p.customerName ? { ...c, outstanding: Math.max(0, c.outstanding - p.amount) } : c)),
      )
      addAudit({ user: p.receivedBy, role: 'Accountant', action: 'Recorded Payment', module: 'Finance', detail: `₹${p.amount.toLocaleString('en-IN')} ${p.method} against ${p.invoiceNumber}`, severity: 'Info' })
      toast('Payment recorded successfully')
    },
    [addAudit, toast],
  )

  const addRepair = useCallback(
    (r: RepairTicket) => {
      setRepairs((prev) => [r, ...prev])
      addAudit({ user: 'Pooja Singh', role: 'Cashier', action: 'Created Repair Ticket', module: 'Repairs', detail: `${r.id} — ${r.product} for ${r.customerName}`, severity: 'Info' })
      toast('Repair ticket created successfully')
    },
    [addAudit, toast],
  )

  const updateRepairStatus = useCallback(
    (id: string, status: RepairStatus) => {
      const r = repairsRef.current.find((x) => x.id === id)
      setRepairs((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)))
      if (status === 'Ready' && r) {
        addNotification({ type: 'Repair Ready', title: 'Repair ready for delivery', message: `${r.id} ${r.product} ready — notify ${r.customerName}.`, severity: 'success' })
      }
      toast('Repair status updated')
    },
    [addNotification, toast],
  )

  const addRepairNote = useCallback(
    (id: string, note: string) => {
      setRepairs((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, notes: [...r.notes, { date: new Date().toISOString().slice(0, 10), note, by: 'Suprime Adhikari' }] } : r,
        ),
      )
      toast('Note added')
    },
    [toast],
  )

  const addExchange = useCallback(
    (e: Exchange) => {
      setExchanges((prev) => [e, ...prev])
      addAudit({ user: 'Amit Kumar', role: 'Sales Executive', action: 'Exchange Completed', module: 'Exchange', detail: `${e.id} — ${e.customerName}: old ${e.oldItem} → ${e.newItem}`, severity: 'Info' })
      toast('Exchange recorded successfully')
    },
    [addAudit, toast],
  )

  const addBuyback = useCallback(
    (b: Buyback) => {
      setBuybacks((prev) => [b, ...prev])
      addAudit({ user: 'Amit Kumar', role: 'Sales Executive', action: 'Buyback Completed', module: 'Buyback', detail: `${b.id} — ${b.customerName}: ${b.item} ₹${b.finalValue.toLocaleString('en-IN')}`, severity: 'Info' })
      toast('Buyback receipt generated')
    },
    [addAudit, toast],
  )

  const updateCustomOrderStatus = useCallback(
    (id: string, status: CustomOrder['status']) => {
      setCustomOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
      toast('Custom order status updated')
    },
    [toast],
  )

  const updateMetalRate = useCallback(
    (purity: string, metal: string, newRate: number) => {
      const existing = metalRatesRef.current.find((r) => r.purity === purity && r.metal === metal)
      if (!existing) return
      setMetalRates((prev) =>
        prev.map((r) =>
          r.purity === purity && r.metal === metal
            ? { ...r, previousRate: r.rate, rate: newRate, history: [...r.history.slice(1), { date: '11 Aug', rate: newRate }] }
            : r,
        ),
      )
      setRatesUpdatedAt(new Date().toISOString())
      addAudit({
        user: 'Suprime Adhikari',
        role: 'Super Admin',
        action: 'Changed Gold Rate',
        module: 'Metal Rates',
        detail: `${metal} ${purity} rate updated`,
        before: `₹${existing.rate.toLocaleString('en-IN')}/g`,
        after: `₹${newRate.toLocaleString('en-IN')}/g`,
        severity: 'Warning',
      })
      toast('Gold rate updated')
    },
    [addAudit, toast],
  )

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const addFollowUp = useCallback(
    (f: FollowUp) => {
      setFollowUps((prev) => [f, ...prev])
      toast('Follow-up created')
    },
    [toast],
  )

  const updateFollowUpStatus = useCallback((id: string, status: FollowUp['status']) => {
    setFollowUps((prev) => prev.map((f) => (f.id === id ? { ...f, status } : f)))
  }, [])

  const togglePermission = useCallback((role: Role, key: string) => {
    setRolePermissions((prev) => {
      const has = prev[role].includes(key)
      return { ...prev, [role]: has ? prev[role].filter((k) => k !== key) : [...prev[role], key] }
    })
  }, [])

  const addExpense = useCallback(
    (e: Expense) => {
      setExpenses((prev) => [e, ...prev])
      toast('Expense recorded successfully')
    },
    [toast],
  )

  const addTransfer = useCallback(
    (t: Omit<StockTransfer, 'id'>) => {
      setTransfers((prev) => [{ ...t, id: genId('TRF') }, ...prev])
      toast('Stock transfer initiated')
    },
    [toast],
  )

  const addSalesReturn = useCallback(
    (r: SalesReturn) => {
      setSalesReturns((prev) => [r, ...prev])
      toast('Sales return recorded')
    },
    [toast],
  )

  const addPurchase = useCallback(
    (p: Purchase) => {
      setPurchases((prev) => [p, ...prev])
      addAudit({ user: 'Rajesh Verma', role: 'Inventory Manager', action: 'Purchase Entry', module: 'Purchase', detail: `${p.invoiceNumber} from ${p.supplierName} — ₹${p.total.toLocaleString('en-IN')}`, severity: 'Info' })
      toast('Purchase recorded successfully')
    },
    [addAudit, toast],
  )

  const addPurchaseReturn = useCallback(
    (r: PurchaseReturn) => {
      setPurchaseReturns((prev) => [r, ...prev])
      toast('Purchase return recorded')
    },
    [toast],
  )

  const addSupplier = useCallback(
    (s: Supplier) => {
      setSuppliers((prev) => [s, ...prev])
      toast('Supplier added successfully')
    },
    [toast],
  )

  const value = useMemo(
    () => ({
      products,
      customers,
      invoices,
      payments,
      salesReturns,
      stockLedger,
      transfers,
      suppliers,
      purchases,
      purchaseOrders,
      purchaseReturns,
      repairs,
      exchanges,
      buybacks,
      customOrders,
      employees,
      branches,
      auditLogs,
      notifications,
      expenses,
      followUps: followUpsState,
      metalRates,
      ratesUpdatedAt,
      rolePermissions,
      currentBranch,
      toasts,
      toast,
      dismissToast,
      setCurrentBranch,
      addProduct,
      stockIn,
      stockOut,
      addTransfer,
      addCustomer,
      createInvoice,
      recordPayment,
      addRepair,
      updateRepairStatus,
      addRepairNote,
      addExchange,
      addBuyback,
      updateCustomOrderStatus,
      updateMetalRate,
      markNotificationRead,
      markAllNotificationsRead,
      addFollowUp,
      updateFollowUpStatus,
      togglePermission,
      addExpense,
      addAudit,
      addNotification,
      addSalesReturn,
      addPurchase,
      addPurchaseReturn,
      addSupplier,
    }),
    [
      products, customers, invoices, payments, salesReturns, stockLedger, transfers, suppliers, purchases,
      purchaseOrders, purchaseReturns, repairs, exchanges, buybacks, customOrders, employees, branches,
      auditLogs, notifications, expenses, followUpsState, metalRates, ratesUpdatedAt, rolePermissions,
      currentBranch, toasts, toast, dismissToast, addProduct, stockIn, stockOut, addTransfer, addCustomer,
      createInvoice, recordPayment, addRepair, updateRepairStatus, addRepairNote, addExchange, addBuyback,
      updateCustomOrderStatus, updateMetalRate, markNotificationRead, markAllNotificationsRead, addFollowUp,
      updateFollowUpStatus, togglePermission, addExpense, addAudit, addNotification, addSalesReturn,
      addPurchase, addPurchaseReturn, addSupplier,
    ],
  )

  return <ErpContext.Provider value={value}>{children}</ErpContext.Provider>
}

export function useErp() {
  const ctx = useContext(ErpContext)
  if (!ctx) throw new Error('useErp must be used within ErpProvider')
  return ctx
}
