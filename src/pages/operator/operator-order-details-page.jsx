import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  Package,
  UserRound,
  CalendarDays,
  Settings,
  FileText,
  Printer,
  Ruler,
  ShieldCheck,
  Truck,
  CheckCircle,
  Clock3,
} from "lucide-react";

import {
  useOperatorOrderDetails,
  useStartOperatorPrint,
  useCompleteOperatorPrint,
  useShipOperatorOrder,
  useDeliverOperatorOrder,
} from "../../hooks/use-dashboard";

const API_URL = "https://badeelproject-production.up.railway.app";

const statusNames = {
  APPROVED: "بانتظار الطباعة",
  PRINTING: "قيد الطباعة",
  READY_TO_SHIP: "جاهز للشحن",
  SHIPPED: "تم الشحن",
};

function formatDate(value) {
  if (!value) return "—";

  return new Date(value).toLocaleString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="designer-summary-item">
      <div className="designer-summary-icon">
        <Icon size={20} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value || "—"}</strong>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <tr>
      <th>{label}</th>
      <td>{value || "—"}</td>
    </tr>
  );
}

export default function OperatorOrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [printerName, setPrinterName] = useState("");
  const [qcPassed, setQcPassed] = useState("true");
  const [measuredDims, setMeasuredDims] = useState("");
  const [failureReason, setFailureReason] = useState("");
  const [qcNotes, setQcNotes] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useOperatorOrderDetails(id);

  const startPrint = useStartOperatorPrint();
  const completePrint = useCompleteOperatorPrint();
  const shipOrder = useShipOperatorOrder();
  const deliverOrder = useDeliverOperatorOrder();

  const order = data?.data || data?.order || data;
  const job = order?.job || order?.printJobs?.[0];

  const status = order?.orderStatus;

  function handleStartPrint(e) {
    e.preventDefault();

    if (!printerName.trim()) {
      alert("يرجى إدخال اسم الطابعة.");
      return;
    }

    startPrint.mutate({
      id,
      printerName: printerName.trim(),
    });
  }

  function handleCompletePrint(e) {
    e.preventDefault();

    if (!job?.id) {
      alert("لم يتم العثور على مهمة الطباعة لهذا الطلب.");
      return;
    }

    completePrint.mutate({
      jobId: job.id,
      payload: {
        qcPassed: qcPassed === "true",
        measuredDims,
        failureReason,
        qcNotes,
      },
    });
  }

  function handleShip() {
    if (!window.confirm("هل أنت متأكد من تأكيد شحن الطلب؟")) return;
    shipOrder.mutate(id);
  }

  function handleDeliver() {
    if (!window.confirm("هل أنت متأكد من تأكيد تسليم الطلب؟")) return;
    deliverOrder.mutate(id);
  }

  if (isLoading) {
    return <div className="empty-state">جاري تحميل تفاصيل الطلب...</div>;
  }

  if (isError || !order) {
    return (
      <div className="empty-state">
        <p>تعذر تحميل تفاصيل الطلب.</p>
        <p>{error?.message}</p>
        <button
          className="button button-primary"
          onClick={() => refetch()}
        >
          إعادة المحاولة
        </button>
      </div>
    );
  }

  return (
    <section className="designer-details-page">
      {/* Header */}
      <div className="designer-page-header">
        <div>
          <div className="designer-breadcrumb">
            <Link to="/operator/orders">طلبات الطباعة</Link>
            <span>/</span>
            <span>تفاصيل الطلب #{order.id}</span>
          </div>

          <h1>تفاصيل طلب الطباعة</h1>

          <span className={`designer-status status-${status?.toLowerCase()}`}>
            {statusNames[status] || status}
          </span>
        </div><button
          className="designer-back-button"
          onClick={() => navigate("/operator/orders")}
        >
          <ArrowRight size={18} />
          العودة للطلبات
        </button>
      </div>

      {/* Summary */}
      <div className="designer-order-summary">
        <InfoItem
          icon={Package}
          label="رقم الطلب"
          value={`#${order.id}`}
        />

        <InfoItem
          icon={UserRound}
          label="اسم العميل"
          value={order.user?.name}
        />

        <InfoItem
          icon={CalendarDays}
          label="تاريخ الطلب"
          value={formatDate(order.createdAt)}
        />

        <InfoItem
          icon={Settings}
          label="نوع الطلب"
          value={order.orderType === "CUSTOM" ? "تصنيع حسب الطلب" : "من المكتبة"}
        />
      </div>

      <div className="designer-main-grid">
        {/* Order information */}
        <div className="designer-card designer-order-info-card">
          <div className="panel-heading">
            <h2>
              <FileText size={20} />
              بيانات الطلب
            </h2>
          </div>

          <table className="designer-details-table">
            <tbody>
              <DetailRow label="اسم القطعة" value={order.partName} />
              <DetailRow label="الجهاز" value={order.device} />
              <DetailRow label="الشركة" value={order.brand} />
              <DetailRow label="الموديل" value={order.model} />
              <DetailRow label="الكمية" value={order.quantity} />
              <DetailRow
                label="الأبعاد المطلوبة"
                value={
                  order.lengthMm && order.widthMm && order.heightMm ?
                   ` ${order.lengthMm} × ${order.widthMm} × ${order.heightMm} mm`
                    : "—"
                }
              />
              <DetailRow
                label="المادة"
                value={order.material?.name}
              />
              <DetailRow
                label="اللون"
                value={order.material?.color}
              />
              <DetailRow
                label="عنوان التوصيل"
                value={order.deliveryAddress}
              />
              <DetailRow
                label="طريقة الدفع"
                value={order.payment?.paymentMethod}
              />
              <DetailRow
                label="حالة الدفع"
                value={order.payment?.paymentStatus}
              />
              <DetailRow
                label="الملاحظات"
                value={order.notes}
              />
            </tbody>
          </table>
        </div>

        {/* Print job information */}
        <div className="designer-card">
          <div className="panel-heading">
            <h2>
              <Printer size={20} />
              معلومات مهمة الطباعة
            </h2>
          </div>

          {job ? (
            <table className="designer-details-table">
              <tbody>
                <DetailRow label="رقم المهمة" value={job.id} />
                <DetailRow label="اسم الطابعة" value={job.printerName} />
                <DetailRow
                  label="حالة الطباعة"
                  value={job.printStatus}
                />
                <DetailRow
                  label="تاريخ بدء الطباعة"
                  value={formatDate(job.startedAt)}
                />
                <DetailRow
                  label="تاريخ انتهاء الطباعة"
                  value={formatDate(job.finishedAt)}
                />
                <DetailRow
                  label="نتيجة فحص الجودة"
                  value={
                    job.qcPassed === null
                      ? "لم يتم الفحص بعد"
                      : job.qcPassed
                        ? "ناجح"
                        : "فاشل"}
                />
                <DetailRow
                  label="الأبعاد المقاسة"
                  value={job.measuredDims}
                />
                <DetailRow
                  label="سبب الفشل"
                  value={job.failureReason}
                />
                <DetailRow
                  label="ملاحظات الجودة"
                  value={job.qcNotes}
                />
              </tbody>
            </table>
          ) : (
            <div className="empty-state">
              لم تبدأ الطباعة لهذا الطلب بعد.
            </div>
          )}

          {order.stlUrl && (
            <a
              href={`${API_URL}${order.stlUrl}`}
              target="_blank"
              rel="noreferrer"
              className="designer-file-banner"
            >
              <FileText size={22} />
              <div>
                <strong>ملف التصميم STL</strong>
                <span>اضغط لفتح ملف الطباعة</span>
              </div>
            </a>
          )}
        </div>
      </div>

      {/* Start printing */}
      {status === "APPROVED" && (
        <div className="designer-card designer-action-banner">
          <div className="panel-heading">
            <h2>
              <Printer size={20} />
              بدء الطباعة
            </h2>
          </div>

          <form onSubmit={handleStartPrint}>
            <div className="form-group">
              <label>اسم الطابعة</label>
              <input
                type="text"
                value={printerName}
                onChange={(e) => setPrinterName(e.target.value)}
                placeholder="أدخل اسم الطابعة"
                required
              />
            </div>

            <button
              type="submit"
              className="button button-primary"
              disabled={startPrint.isPending}
            >
              {startPrint.isPending ? "جاري بدء الطباعة..." : "بدء الطباعة"}
            </button>
          </form>
        </div>
      )}

      {/* Quality control */}
      {status === "PRINTING" && (
        <div className="designer-card designer-action-banner">
          <div className="panel-heading">
            <h2>
              <ShieldCheck size={20} />
              فحص الجودة وإنهاء الطباعة
            </h2>
          </div>

          <form onSubmit={handleCompletePrint}>
            <div className="form-group">
              <label>نتيجة فحص الجودة</label>
              <select
                value={qcPassed}
                onChange={(e) => setQcPassed(e.target.value)}
              >
                <option value="true">ناجح</option>
                <option value="false">فاشل</option>
              </select>
            </div>

            <div className="form-group mr">
              <label>الأبعاد المقاسة</label>
              <input
                type="text"
                value={measuredDims}
                onChange={(e) => setMeasuredDims(e.target.value)}
                placeholder="مثال: 79.8x22.1x15.0"
              />
            </div>

            {qcPassed === "false" && (
              <div className="form-group">
                <label>سبب الفشل</label>
                <textarea
                  value={failureReason}
                  onChange={(e) => setFailureReason(e.target.value)}
                  placeholder="اكتب سبب فشل فحص الجودة"
                />
              </div>
            )}

            <div className="form-group">
              <label>ملاحظات الجودة</label>
              <textarea
                value={qcNotes}
                onChange={(e) => setQcNotes(e.target.value)}
                placeholder="أدخل ملاحظات إضافية إن وجدت"
              />
            </div>

            <button
              type="submit"
              className="button button-primary"
              disabled={completePrint.isPending || !job?.id}
            >
              {completePrint.isPending
                ? "جاري إنهاء الطباعة..."
                : "إنهاء الطباعة"}
            </button>
          </form>
        </div>
      )}{/* Shipping */}
      {status === "READY_TO_SHIP" && (
        <div className="designer-card designer-action-banner">
          <div className="panel-heading">
            <h2>
              <Truck size={20} />
              الشحن
            </h2>
          </div>

          <p>تم إنهاء الطباعة وفحص الجودة. يمكنك الآن تأكيد شحن الطلب.</p>

          <button
            className="button button-primary"
            onClick={handleShip}
            disabled={shipOrder.isPending}
          >
            {shipOrder.isPending ? "جاري تأكيد الشحن..." : "تأكيد الشحن"}
          </button>
        </div>
      )}

      {/* Delivery */}
      {status === "SHIPPED" && (
        <div className="designer-card designer-action-banner">
          <div className="panel-heading">
            <h2>
              <CheckCircle size={20} />
              تسليم الطلب
            </h2>
          </div>

          <p>الطلب تم شحنه. بعد وصوله للعميل يمكنك تأكيد التسليم.</p>

          <button
            className="button button-primary"
            onClick={handleDeliver}
            disabled={deliverOrder.isPending}
          >
            {deliverOrder.isPending ? "جاري تأكيد التسليم..." : "تأكيد التسليم"}
          </button>
        </div>
      )}
    </section>
  );
}