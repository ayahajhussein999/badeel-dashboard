import { useDesignerOrders } from "../../hooks/use-dashboard";
import { useNavigate } from "react-router-dom";

const statusNames = {
  DRAFT: "مسودة",
  IN_REVIEW: "قيد المراجعة",
  NEEDS_INFO: "بحاجة لمعلومات",
  WARRANTY: "ضمان",
  APPROVED: "مقبول",
  REJECTED: "مرفوض",
  COMPLETED: "مكتمل",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("ar");
}

export default function DesignerOrdersPage() {
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useDesignerOrders();

  const orders = Array.isArray(data)
    ? data
    : data?.orders || data?.data?.orders || data?.data || [];

  return (
    <>
      <div className="page-header">
        <div>
          <p className="eyebrow">إدارة التصنيع</p>
          <h2>طلبات التصميم</h2>
          <p className="page-description">
            مراجعة طلبات العملاء ومتابعة مراحل التصميم.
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
          <h3>قائمة الطلبات</h3>
          <span className="count-pill">{orders.length}</span>
        </div>

        {isLoading ? (
          <div className="empty-state">
            جارٍ تحميل الطلبات...
          </div>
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
            <p>ستظهر طلبات التصميم هنا عند وصولها.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>رقم الطلب</th>
                  <th>اسم القطعة</th>
                  <th>العميل</th>
                  <th>الحالة</th>
                  <th>تاريخ الطلب</th>
                  <th>التفاصيل</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order, index) => {
                  const orderId = order.id || order._id;
                  const status = order.orderStatus || order.status;

                  return (
                    <tr key={orderId || index}>
                      <td>
                        <strong>{orderId || "—"}</strong>
                      </td>

                      <td>
                        {order.partName ||
                          order.productName ||
                          order.name ||
                          order.title ||
                          "—"}
                      </td>

                      <td>
                        {order.customerName ||
                          order.user?.name ||
                          order.customer?.name ||
                          "—"}
                      </td>

                      <td>
                        <span className="badge">
                          {statusNames[status] || status || "غير محدد"}
                        </span>
                      </td>

                      <td>
                        {formatDate(
                          order.createdAt || order.created_at
                        )}
                      </td><td>
                        <button
                          className="button button-secondary"
                          disabled={!orderId}
                          onClick={() =>
                            navigate(`/designer/orders/${orderId}`)
                          }
                        >
                          عرض التفاصيل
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