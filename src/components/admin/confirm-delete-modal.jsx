import { AlertTriangle, X } from "lucide-react";

export default function ConfirmDeleteModal({
  isOpen,
  itemName,
  onClose,
  onConfirm,
  loading,
}) {
  if (!isOpen) return null;

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "rgba(11, 45, 75, .65)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#FFFFFF",
          borderRadius: "16px",
          padding: "28px",
          textAlign: "center",
          direction: "rtl",
          boxShadow: "0 20px 60px rgba(0,0,0,.25)",
          borderTop: "5px solid #F57C00",
        }}
      >
        <div style={{ color: "#F57C00", marginBottom: "14px" }}>
          <AlertTriangle size={42} style={{ margin: "auto" }} />
        </div>

        <h3 style={{ color: "#0B2D4B", margin: "0 0 10px", fontSize: "21px" }}>
          هل أنت متأكد من الحذف؟
        </h3>

        <p style={{ color: "#687985", lineHeight: 1.8, fontSize: "14px" }}>
          سيتم حذف القطعة {itemName ? "${itemName}" : ""} من المكتبة.
          لا يمكن التراجع عن هذه العملية.
        </p>

        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
          <button
            className="button"
            onClick={onConfirm}
            disabled={loading}
            style={{
              flex: 1,
              background: "#D63A4F",
              color: "#FFFFFF",
              border: "1px solid #D63A4F",
            }}
          >
            {loading ? "جارٍ الحذف..." : "نعم، احذف"}
          </button>

          <button
            className="button button-secondary"
            onClick={onClose}
            disabled={loading}
            style={{ flex: 1 }}
          >
            إلغاء
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          style={{
            position: "absolute",
            opacity: 0,
            pointerEvents: "none",
          }}
        >
          <X />
        </button>
      </div>
    </div>
  );
}