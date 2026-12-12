import { useNavigate } from "react-router-dom";
import { useOperatorOrders } from "../../hooks/use-dashboard";

const statusNames = {
  APPROVED: "بانتظار الطباعة",
  PRINTING: "قيد الطباعة",
  READY_TO_SHIP: "جاهز للشحن",
  SHIPPED: "تم الشحن",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("ar");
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

  const orders = Array.isArray(data)
    ? data
    : data?.orders || data?.data?.orders || data?.data || [];

  return (
    <>
      <div className="page-header">
        <div>
          <p className="eyebrow">إدارة الإنتاج</p>
          <h2>طلبات الطباعة والتجهيز</h2>
          <p className="page-description">
            متابعة طلبات الطباعة وإدارة التجهيز والشحن.
          </p>
        </div>

        <button
          className="button button-primary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "جارٍ التحديث..." : "تحديث الطلبات"}
        </button>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>قائمة طلبات الطباعة</h3>
          <span className="count-pill">{orders.length}</span>
        </div>

        {isLoading ? (
          <div className="empty-state">جارٍ تحميل الطلبات...</div>
        ) : isError ? (
          <div className="empty-state">
            <p>
              {error?.response?.data?.message ||
                error?.message ||
                "تعذر تحميل الطلبات."}
            </p>

            <button
              className="button button-primary"
              onClick={() => refetch()}
            >
              إعادة المحاولة
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <h3>لا توجد طلبات حالياً</h3>
            <p>ستظهر طلبات الطباعة هنا عند إسنادها للمشغّل.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>اسم القطعة</th>
                  <th>الحالة</th>
                  <th>تاريخ الطلب</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order, index) => {
                  const orderId = order.id || order._id;
                  const status = order.orderStatus || order.status;

                  return (
                    <tr key={orderId || index} className="font" >
                      <td>{orderId || "—"}</td>

                      <td>
                        {order.partName ||
                          order.productName ||
                          order.name ||
                          order.title ||
                          "—"}
                      </td>

                      <td>
                        <span className="badge">
                          {statusNames[status] || status || "—"}
                        </span>
                      </td>

                      <td>
                        {formatDate(order.createdAt || order.created_at)}
                      </td>

                      <td>
                        <button
                          className="button button-primary"
                          onClick={() =>
                            navigate(`/operator/orders/${orderId}`)
                          }
                          disabled={!orderId}
                        >
                          التفاصيل
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}