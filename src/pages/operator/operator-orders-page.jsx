import { useNavigate } from "react-router-dom";
import { useOperatorOrders } from "../../hooks/use-dashboard";

const statusNames = {
  APPROVED: "بانتظار الطباعة",
  PRINTING: "قيد الطباعة",
  READY_TO_SHIP: "جاهز للشحن",
  SHIPPED: "تم الشحن",
};

function getOrders(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.orders)) return data.orders;
  if (Array.isArray(data?.data?.orders)) return data.data.orders;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function OrdersSection({
  title,
  status,
  data,
  isLoading,
  isError,
  error,
  onRetry,
  onOpen,
}) {
  const orders = getOrders(data);

  const filteredOrders = orders.filter(
    (order) => order.orderStatus === status
  );

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>{title}</h2>
        <span className="count-pill">{filteredOrders.length}</span>
      </div>

      {isLoading ? (
        <div className="empty-state">جاري تحميل الطلبات...</div>
      ) : isError ? (
        <div className="empty-state">
          <p>{error?.message || "حدث خطأ أثناء تحميل الطلبات."}</p>
          <button
            className="button button-primary"
            onClick={onRetry}
          >
            إعادة المحاولة
          </button>
        </div>
      ) : filteredOrders.length === 0 ? (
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
                    <span
                      className={`badge status-${status.toLowerCase()}`}
                    >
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

  const approved = useOperatorOrders("APPROVED");
  const printing = useOperatorOrders("PRINTING");
  const readyToShip = useOperatorOrders("READY_TO_SHIP");
  const shipped = useOperatorOrders("SHIPPED");

  const isFetching =
    approved.isFetching ||
    printing.isFetching ||
    readyToShip.isFetching ||
    shipped.isFetching;

  function refreshOrders() {
    approved.refetch();
    printing.refetch();
    readyToShip.refetch();
    shipped.refetch();
  }

  return (
    <div dir="rtl">
    <section className="operator-page">
      <div className="page-header">
        <div>
          <span className="eyebrow">لوحة المشغّل</span>
          <h1>طلبات الطباعة</h1>
          <p className="page-description">
            متابعة مراحل الإنتاج والطباعة والشحن والتسليم.
          </p>
        </div><button
          className="button button-primary"
          onClick={refreshOrders}
          disabled={isFetching}
        >
          {isFetching ? "جاري التحديث..." : "تحديث الطلبات"}
        </button>
      </div>

      <OrdersSection
        title="بانتظار الطباعة"
        status="APPROVED"
        data={approved.data}
        isLoading={approved.isLoading}
        isError={approved.isError}
        error={approved.error}
        onRetry={approved.refetch}
        onOpen={(id) => navigate(`/operator/orders/${id}`)}
      />

      <OrdersSection
        title="قيد الطباعة"
        status="PRINTING"
        data={printing.data}
        isLoading={printing.isLoading}
        isError={printing.isError}
        error={printing.error}
        onRetry={printing.refetch}
        onOpen={(id) => navigate(`/operator/orders/${id}`)}
      />

      <OrdersSection
        title="جاهز للشحن"
        status="READY_TO_SHIP"
        data={readyToShip.data}
        isLoading={readyToShip.isLoading}
        isError={readyToShip.isError}
        error={readyToShip.error}
        onRetry={readyToShip.refetch}
        onOpen={(id) => navigate(`/operator/orders/${id}`)}
      />

      <OrdersSection
        title="تم الشحن"
        status="SHIPPED"
        data={shipped.data}
        isLoading={shipped.isLoading}
        isError={shipped.isError}
        error={shipped.error}
        onRetry={shipped.refetch}
        onOpen={(id) => navigate(`/operator/orders/${id}`)}
      />
    </section>
    </div>
  );
}