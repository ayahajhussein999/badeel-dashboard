import { useDesignerOrders } from "../../hooks/use-dashboard";
import { useNavigate } from "react-router-dom";

const statusNames = {
  IN_REVIEW: "قيد المراجعة",
  NEEDS_INFO: "بحاجة لمعلومات",
  WARRANTY: "ضمان",
};

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("ar");
}

function getOrders(data) {
  if (Array.isArray(data)) return data;

  return (
    data?.orders ||
    data?.data?.orders ||
    data?.data ||
    []
  );
}

function OrdersSection({
  title,
  status,
  data,
  isLoading,
  isError,
  error,
  onRetry,
}) {
  const navigate = useNavigate();
  const orders = getOrders(data);

  return (
    <section className="panel">
      <div className="panel-heading">
        <h3>{title}</h3>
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
            onClick={onRetry}
          >
            إعادة المحاولة
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state">
          لا توجد طلبات {title} حالياً.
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

                const orderStatus =
                  order.orderStatus || order.status || status;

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
                        {statusNames[orderStatus] ||
                          orderStatus ||
                          "غير محدد"}
                      </span>
                    </td>

                    <td>
                      {formatDate(
                        order.createdAt || order.created_at
                      )}
                    </td>

                    <td>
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
  );
}

export default function DesignerOrdersPage() {
  const {
    data: reviewData,
    isLoading: reviewLoading,
    isError: reviewError,
    error: reviewErrorData,
    refetch: refetchReview,
  } = useDesignerOrders("IN_REVIEW");const {
    data: infoData,
    isLoading: infoLoading,
    isError: infoError,
    error: infoErrorData,
    refetch: refetchInfo,
  } = useDesignerOrders("NEEDS_INFO");

  const {
    data: warrantyData,
    isLoading: warrantyLoading,
    isError: warrantyError,
    error: warrantyErrorData,
    refetch: refetchWarranty,
  } = useDesignerOrders("WARRANTY");

  const isFetching =
    reviewLoading || infoLoading || warrantyLoading;

  const handleRefresh = () => {
    refetchReview();
    refetchInfo();
    refetchWarranty();
  };

  return (
   <div dir="rtl">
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
          onClick={handleRefresh}
          disabled={isFetching}
        >
          تحديث الطلبات
        </button>
      </div>

      <OrdersSection
        title="طلبات بحاجة لمراجعة"
        status="IN_REVIEW"
        data={reviewData}
        isLoading={reviewLoading}
        isError={reviewError}
        error={reviewErrorData}
        onRetry={refetchReview}
      />

      <OrdersSection
        title="طلبات بانتظار معلومات إضافية"
        status="NEEDS_INFO"
        data={infoData}
        isLoading={infoLoading}
        isError={infoError}
        error={infoErrorData}
        onRetry={refetchInfo}
      />

      <OrdersSection
        title="طلبات الضمان"
        status="WARRANTY"
        data={warrantyData}
        isLoading={warrantyLoading}
        isError={warrantyError}
        error={warrantyErrorData}
        onRetry={refetchWarranty}
      />
    </div>
  );
}