import { useNavigate } from "react-router-dom";
import { useOperatorOrders } from "../../hooks/use-dashboard";

const statusNames = {
  APPROVED: "بانتظار الطباعة",
  PRINTING: "قيد الطباعة",
  READY_TO_SHIP: "جاهز للشحن",
  SHIPPED: "تم الشحن",
};

const statusOrder = [
  "APPROVED",
  "PRINTING",
  "READY_TO_SHIP",
  "SHIPPED",
];

function getOrders(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.orders)) return data.orders;
  if (Array.isArray(data?.data?.orders)) return data.data.orders;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("ar-SY", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function OrdersSection({ title, status, orders, onOpen }) {
  const filteredOrders = orders.filter(
    (order) => order.orderStatus === status
  );

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>{title}</h2>
        <span className="count-pill">{filteredOrders.length}</span>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-state">
          لا توجد طلبات ضمن هذه المرحلة حالياً.
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>اسم القطعة</th>
                <th>العميل</th>
                <th>المادة</th>
                <th>تاريخ الطلب</th>
                <th>الحالة</th>
                <th>التفاصيل</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.partName || "—"}</td>
                  <td>{order.user?.name || "—"}</td>
                  <td>{order.material?.name || "—"}</td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>
                    <span className={`badge status-${status.toLowerCase()}`}>
                      {statusNames[status]}
                    </span>
                  </td>
                  <td>
                    <button
                      className="button button-primary"
                      onClick={() => onOpen(order.id)}
                    >
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function OperatorOrdersPage() {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useOperatorOrders();

  const orders = getOrders(data);

  if (isLoading) {
    return (
      <section className="operator-page">
        <div className="empty-state">جاري تحميل الطلبات...</div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="operator-page">
        <div className="empty-state">
          <p>حدث خطأ أثناء تحميل الطلبات.</p>
          <p>{error?.message}</p>
          <button
            className="button button-primary"
            onClick={() => refetch()}
          >
            إعادة المحاولة
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="operator-page">
      <div className="page-header">
        <div>
          <span className="eyebrow">لوحة المشغّل</span>
          <h1>طلبات الطباعة</h1>
          <p className="page-description">
            متابعة مراحل الإنتاج والطباعة والشحن والتسليم.
          </p>
        </div>

        <button
          className="button button-primary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "جاري التحديث..." : "تحديث الطلبات"}
        </button>
      </div>{statusOrder.map((status) => (
        <OrdersSection
          key={status}
          title={statusNames[status]}
          status={status}
          orders={orders}
          onOpen={(id) => navigate(`/operator/orders/${id}`)}
        />
      ))}
    </section>
  );
}