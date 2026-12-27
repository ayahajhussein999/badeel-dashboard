import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useDesignerOrderDetails,
  useRequestOrderInfo,
  useRejectDesignerOrder,
  useUploadDesignerOrderDesign,
  useRefundWarranty,
} from "../../hooks/use-dashboard";
import {
  ArrowRight,
  Package,
  UserRound,
  CalendarDays,
  Settings,
  FileText,
  Images,
  UploadCloud,
  MessageSquare,
  X,
  Info,
  ShieldCheck,
  RotateCcw,
  Star,
} from "lucide-react";

const API_URL = "https://badeelproject-production.up.railway.app";

const statusNames = {
  IN_REVIEW: "قيد المراجعة",
  NEEDS_INFO: "بحاجة لمعلومات",
  WARRANTY: "ضمان",
  APPROVED: "تمت الموافقة",
  REJECTED: "مرفوض",
  COMPLETED: "مكتمل",
};

export default function DesignerOrderDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [rejectReason, setRejectReason] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const { data, isLoading, isError, error } =
    useDesignerOrderDetails(id);

  const requestInfo = useRequestOrderInfo();
  const rejectOrder = useRejectDesignerOrder();
  const uploadDesign = useUploadDesignerOrderDesign();
  const refundWarranty = useRefundWarranty();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    requestInfo.mutate(
      { id, message: message.trim() },
      { onSuccess: () => setMessage("") }
    );
  };

  const handleUpload = (e) => {
    e.preventDefault();

    if (!file) return;

    uploadDesign.mutate(
      { id, file },
      { onSuccess: () => setFile(null) }
    );
  };

  const handleReject = (e) => {
    e.preventDefault();

    const reason = rejectReason.trim();

    if (reason.length < 5 || reason.length > 500) return;

    rejectOrder.mutate(
      { id, reason },
      {
        onSuccess: () => setRejectReason(""),
      }
    );
  };

  const handleRefund = () => {
    if (!window.confirm("هل أنت متأكد من استرداد مبلغ الضمان؟")) return;

    refundWarranty.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="empty-state">
        جارٍ تحميل تفاصيل الطلب...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="empty-state">
        تعذر تحميل الطلب:{" "}
        {error?.response?.data?.message || error?.message}
      </div>
    );
  }

  if (!data) return null;

  const images = data.images || [];
  const designFiles = data.designFiles || [];
  const latestDesign = designFiles[designFiles.length - 1];

  const isInReview = data.orderStatus === "IN_REVIEW";
  const isNeedsInfo = data.orderStatus === "NEEDS_INFO";
  const isWarranty = data.orderStatus === "WARRANTY";
  const isRejected = data.orderStatus === "REJECTED";

  const formattedDate = data.createdAt
    ? new Date(data.createdAt).toLocaleDateString("en-GB")
    : "—";

  const activeImage =
    images.find((image) => image.url === selectedImage)?.url ||
    images[0]?.url;

  return (
    <section className="designer-details-page">
      {/* Header */}
      <div className="designer-page-header">
        <div>
          <div className="designer-breadcrumb">
            لوحة التحكم <span>›</span> طلبات التصميم <span>›</span>{" "}
            تفاصيل الطلب #{data.id}
          </div>

          <h2>تفاصيل الطلب رقم #{data.id}</h2>

          <span
            className={`designer-status status-${data.orderStatus?.toLowerCase()}`}
          >
            {statusNames[data.orderStatus] || data.orderStatus}
          </span>
        </div>

        <button
          className="designer-back-button"
          onClick={() => navigate("/designer/orders")}
        >
          <ArrowRight size={19} />
          العودة إلى الطلبات
        </button>
      </div>

      {/* Rejected alert */}
      {isRejected && (
        <div className="designer-state-banner rejected-banner">
          <div className="designer-banner-icon">
            <X size={25} />
          </div><div>
            <strong>تم رفض هذا الطلب</strong>
            <p>
              تم رفض الطلب من قبل المصمم، ويجب إعادة مبلغ الطلب إلى العميل.
            </p>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="designer-order-summary">
        <div className="designer-summary-item">
          <Package size={23} />
          <div>
            <span>اسم القطعة</span>
            <strong>{data.partName || "—"}</strong>
          </div>
        </div>

        <div className="designer-summary-item">
          <UserRound size={23} />
          <div>
            <span>العميل</span>
            <strong>{data.user?.name || "—"}</strong>
          </div>
        </div>

        <div className="designer-summary-item">
          <CalendarDays size={23} />
          <div>
            <span>تاريخ الطلب</span>
            <strong>{formattedDate}</strong>
          </div>
        </div>

        <div className="designer-summary-item">
          <Settings size={23} />
          <div>
            <span>نوع الطلب</span>
            <strong>
              {data.orderType === "CUSTOM"
                ? "طلب مخصص"
                : "طلب من المكتبة"}
            </strong>
          </div>
        </div>
      </div>

      {/* Main details */}
      <div className="designer-main-grid">
        {/* Images */}
        <div className="designer-card designer-images-card">
          <h3>
            <Images size={21} />
            صور القطعة
          </h3>

          {images.length > 0 ? (
            <div className="designer-gallery">
              <div className="designer-gallery-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={image.id || image.url || index}
                    className={`designer-thumbnail ${
                      selectedImage === image.url ? "active" : ""
                    }`}
                    onClick={() => setSelectedImage(image.url)}
                  >
                    <img
                      src={`${API_URL}${image.url}`}
                      alt={`صورة ${index + 1}`}
                    />
                  </button>
                ))}
              </div>

              <button
                className="designer-gallery-main"
                onClick={() =>
                  setSelectedImage(selectedImage || images[0].url)
                }
              >
                <img
                  src={`${API_URL}${activeImage}`}
                  alt="صورة القطعة الرئيسية"
                />
              </button>
            </div>
          ) : (
            <div className="designer-no-images">
              لا توجد صور مرفقة بالطلب.
            </div>
          )}
        </div>

        {/* Order information */}
        <div className="designer-card designer-order-info-card">
          <h3>
            <FileText size={21} />
            تفاصيل الطلب
          </h3>

          <div className="designer-details-table">
            <div>
              <span>الأبعاد</span>
              <strong>
                الطول: {data.lengthMm ?? "—"} مم
                <b>•</b>
                العرض: {data.widthMm ?? "—"} مم
                <b>•</b>
                الارتفاع: {data.heightMm ?? "—"} مم
              </strong>
            </div>

            <div>
              <span>الجهاز</span>
              <strong>{data.device || "—"}</strong>
            </div>

            <div>
              <span>العلامة التجارية</span>
              <strong>{data.brand || "—"}</strong>
            </div>

            <div>
              <span>الموديل</span>
              <strong>{data.model || "—"}</strong>
            </div>

            <div>
              <span>الكمية</span>
              <strong>{data.quantity ?? "—"}</strong>
            </div>

            <div>
              <span>المادة</span>
              <strong>
                <em>{data.material?.name || "—"}</em>
              </strong>
            </div><div>
              <span>اللون / التشطيب</span>
              <strong>{data.material?.color || "—"}</strong>
            </div>

            <div>
              <span>ملاحظات العميل</span>
              <strong>{data.notes || "—"}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Design file */}
      {latestDesign && (
        <div className="designer-file-banner">
          <div>
            <FileText size={22} />
            <div>
              <strong>ملف التصميم المرفوع</strong>
              <span>الإصدار رقم {latestDesign.version}</span>
            </div>
          </div>

          <a
            href={`${API_URL}${latestDesign.fileUrl}`}
            target="_blank"
            rel="noreferrer"
          >
            عرض ملف STL
          </a>
        </div>
      )}

      {/* IN REVIEW */}
      {isInReview && (
        <div className="designer-action-banner review-banner">
          <div className="designer-action-description">
            <Info size={22} />
            <div>
              <strong>ملاحظة مهمة</strong>
              <p>
                يرجى مراجعة الطلب ورفع ملف التصميم STL عند الانتهاء.
              </p>
            </div>
          </div>

          <div className="designer-action-buttons">
            <form onSubmit={handleUpload} className="designer-upload-inline">
              <label htmlFor="designer-stl">
                <UploadCloud size={19} />
                {file ? file.name : "رفع ملف التصميم (STL)"}
              </label>

              <input
                id="designer-stl"
                type="file"
                accept=".stl,model/stl"
                onChange={(e) =>
                  setFile(e.target.files?.[0] || null)
                }
              />

              <button
                type="submit"
                className="designer-action-primary"
                disabled={!file || uploadDesign.isPending}
              >
                {uploadDesign.isPending ? "جارٍ الرفع..." : "تأكيد الرفع"}
              </button>
            </form>

            <form
              className="designer-request-inline"
              onSubmit={handleSubmit}
            >
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="اكتب المعلومات المطلوبة من العميل..."
                rows={2}
              />

              <button
                type="submit"
                className="designer-action-secondary"
                disabled={!message.trim() || requestInfo.isPending}
              >
                <MessageSquare size={18} />
                {requestInfo.isPending
                  ? "جارٍ الإرسال..."
                  : "طلب معلومات إضافية"}
              </button>
            </form>

            <form
              onSubmit={handleReject}
              className="designer-reject-inline"
            >
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="اكتب سبب رفض الطلب..."
                rows={2}
                maxLength={500}
              />

              <button
                type="submit"
                className="designer-action-danger"
                disabled={
                  rejectReason.trim().length < 5 ||
                  rejectOrder.isPending
                }
              >
                <X size={19} />
                {rejectOrder.isPending
                  ? "جارٍ الرفض..."
                  : "تأكيد رفض الطلب"}
              </button>
            </form>
          </div>

          {uploadDesign.isError && (
            <p className="designer-feedback error">
              تعذر رفع الملف. تأكدي من اختيار ملف STL صحيح.
            </p>
          )}

          {requestInfo.isError && (
            <p className="designer-feedback error">
              تعذر إرسال طلب المعلومات.
            </p>
          )}{rejectOrder.isError && (
            <p className="designer-feedback error">
              تعذر رفض الطلب.
            </p>
          )}

          {uploadDesign.isSuccess && (
            <p className="designer-feedback success">
              تم رفع ملف التصميم بنجاح.
            </p>
          )}
        </div>
      )}

      {/* NEEDS INFO */}
      {isNeedsInfo && (
        <div className="designer-action-banner needs-info-banner">
          <div className="designer-action-description">
            <MessageSquare size={23} />
            <div>
              <strong>بحاجة لمعلومات</strong>
              <p>
                الطلب بانتظار استكمال المعلومات المطلوبة من العميل.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* WARRANTY */}
      {isWarranty && (
        <div className="designer-action-banner warranty-banner">
          <div className="warranty-heading">
            <ShieldCheck size={23} />
            <strong>ضمان</strong>
          </div>

          <div className="warranty-content">
            <div className="warranty-complaint">
              <strong>سبب الشكوى من العميل</strong>
              <p>
                {data.reviewComment || "لم يضف العميل سبباً للشكوى."}
              </p>
            </div>

            {data.rating != null && (
              <div className="warranty-rating">
                <strong>تقييم العميل</strong>
                <div className="warranty-stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={23}
                      fill={
                        index < data.rating ? "#F2A516" : "#DDE2E8"
                      }
                      color={
                        index < data.rating ? "#F2A516" : "#DDE2E8"
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="warranty-refund">
              {data.warrantyStatus === "OPEN" ? (
                <>
                  <button
                    className="designer-action-primary"
                    onClick={handleRefund}
                    disabled={refundWarranty.isPending}
                  >
                    <RotateCcw size={19} />
                    {refundWarranty.isPending
                      ? "جارٍ استرداد المبلغ..."
                      : "استرداد المبلغ"}
                  </button>

                  <small>
                    سيتم تسجيل استرداد المبلغ بعد التأكيد.
                  </small>
                </>
              ) : (
                <strong className="refund-completed">
                  تم استرداد المبلغ
                </strong>
              )}
            </div>
          </div>

          {refundWarranty.isError && (
            <p className="designer-feedback error">
              تعذر استرداد المبلغ.
            </p>
          )}
        </div>
      )}

      {/* Image preview */}
      {selectedImage && (
        <div
          className="designer-image-overlay"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            aria-label="إغلاق الصورة"
          >
            <X size={25} />
          </button>

          <img
            src={`${API_URL}${selectedImage}`}
            alt="صورة القطعة بالحجم الكامل"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}