import AdminDashboard from '../components/admin/AdminDashboard.jsx'
import InventorySection from '../components/admin/InventorySection.jsx'
import OrderListSection from '../components/admin/OrderListSection.jsx'
import { useStore } from '../context/StoreContext.jsx'
import './AdminPage.css'

export default function AdminPage() {
  const {
    summary,
    inventory,
    displayOrders,
    updatingOrderId,
    adjustStock,
    advanceOrderStatus,
  } = useStore()

  return (
    <div className="admin-page">
      <AdminDashboard summary={summary} />
      <InventorySection inventory={inventory} onAdjust={adjustStock} />
      <OrderListSection
        orders={displayOrders}
        updatingOrderId={updatingOrderId}
        onAdvanceStatus={advanceOrderStatus}
      />
    </div>
  )
}
