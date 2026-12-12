import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  useDesignerOrderDetails,
  useRequestOrderInfo,
  useRejectDesignerOrder,
} from "../../hooks/use-dashboard";

export default function DesignerOrderDetailsPage() {
  const { id } = useParams();
  const [message, setMessage] = useState("");

  const { data, isLoading, isError, error } =
    useDesignerOrderDetails(id);

  const requestInfo = useRequestOrderInfo();
  const rejectOrder = useRejectDesignerOrder();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    requestInfo.mutate(
      { id, message: message.trim() },
      {
        onSuccess: () => setMessage(""),
      }
    );
  };

  const handleReject = () => {
    if (!window.confirm("هل أنت متأكد من رفض هذا الطلب؟")) return;
    rejectOrder.mutate(id);
  };

  if (isLoading) {
    return <div className="empty-state">جارٍ تحميل تفاصيل الطلب...</div>;
  }

  if (isError) {
    return (
      <div className="empty-state">
        تعذر تحميل الطلب:{" "}
        {error?.response?.data?.message || error?.message}
      </div>
    );
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <h2>تفاصيل الطلب رقم {id}</h2>
      </div>

      <pre style={{ direction: "ltr", textAlign: "left", overflowX: "auto" }}>
        {JSON.stringify(data, null, 2)}
      </pre>

      <form onSubmit={handleSubmit}>
        <h3>طلب معلومات إضافية</h3>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتب المعلومات المطلوبة من العميل..."
          rows={4}
          style={{ width: "100%", padding: "12px", fontFamily: "inherit" }}
        />

        <button
          type="submit"
          disabled={!message.trim() || requestInfo.isPending}
        >
          {requestInfo.isPending ? "جارٍ الإرسال..." : "إرسال طلب معلومات"}
        </button>

        {requestInfo.isSuccess && <p>تم إرسال طلب المعلومات بنجاح.</p>}
        {requestInfo.isError && <p>تعذر إرسال طلب المعلومات.</p>}
      </form>

      <div style={{ marginTop: "24px" }}>
        <button
          className="button button-danger"
          onClick={handleReject}
          disabled={rejectOrder.isPending}
        >
          {rejectOrder.isPending ? "جارٍ الرفض..." : "رفض الطلب"}
        </button>

        {rejectOrder.isSuccess && <p>تم إرسال طلب الرفض.</p>}
        {rejectOrder.isError && <p>تعذر رفض الطلب.</p>}
      </div>
    </section>
  );
}