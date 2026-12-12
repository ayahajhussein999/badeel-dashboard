import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  brand: "",
  model: "",
  partName: "",
  previewImage: null,
  basePrice: "",
  recommendedMaterialId: "",
  isAvailable: true,
};

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid #DDE2E8",
  borderRadius: "9px",
  background: "#FFFFFF",
  color: "#0B2D4B",
  outline: "none",
  fontFamily: "inherit",
};

export default function LibraryItemModal({
  isOpen,
  item,
  onClose,
  onSubmit,
  loading,
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!isOpen) return;

    setForm(
      item
        ? {
            brand: item.brand || "",
            model: item.model || "",
            partName: item.partName || "",
            previewImage: item.previewImage || "",
            basePrice: item.basePrice ?? "",
            recommendedMaterialId:
              item.recommendedMaterialId ??
              item.recommendedMaterial?.id ??
              "",
            isAvailable: item.isAvailable ?? true,
          }
        : emptyForm
    );
  }, [isOpen, item]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.brand.trim() ||
      !form.model.trim() ||
      !form.partName.trim() ||
      form.basePrice === "" ||
      form.recommendedMaterialId === "" ||
      !Number.isFinite(Number(form.basePrice)) ||
      Number(form.basePrice) < 0 ||
      !Number.isInteger(Number(form.recommendedMaterialId)) ||
      Number(form.recommendedMaterialId) <= 0
    ) {
      return;
    }

    onSubmit({
      brand: form.brand.trim(),
      model: form.model.trim(),
      partName: form.partName.trim(),
      previewImage: form.previewImage,
      basePrice: Number(form.basePrice),
      recommendedMaterialId: Number(form.recommendedMaterialId),
      isAvailable: form.isAvailable,
    });
  };

  const fields = [
    { name: "brand", label: "العلامة التجارية", placeholder: "Samsung" },
    { name: "model", label: "الموديل", placeholder: "WW90T" },
    { name: "partName", label: "اسم القطعة", placeholder: "Door Handle" },
    {
      name: "recommendedMaterialId",
      label: "رقم المادة المقترحة",
      placeholder: "1",
      type: "number",
    },
    {
      name: "basePrice",
      label: "السعر الأساسي",
      placeholder: "9.5",
      type: "number",
    },
  ];

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(11, 45, 75, 0.65)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "620px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#FFFFFF",
          borderRadius: "16px",
          boxShadow: "0 20px 60px rgba(0,0,0,.25)",
          direction: "rtl",
        }}
      >
        <div
          style={{
            background: "#0B2D4B",
            color: "#FFFFFF",
            padding: "20px 24px",
            borderRadius: "16px 16px 0 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "4px solid #F57C00",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "21px" }}>
              {item ? "تعديل بيانات القطعة" : "إضافة قطعة جديدة"}
            </h2>
            <p style={{ margin: "6px 0 0", color: "#DDE2E8", fontSize: "13px" }}>
              أدخل بيانات القطعة المطلوبة
            </p>
          </div><button
            type="button"
            onClick={onClose}
            disabled={loading}
            style={{
              border: 0,
              background: "transparent",
              color: "#FFFFFF",
              cursor: "pointer",
            }}
          >
            <X size={23} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "18px",
            }}
          >
            {fields.map((field) => (
              <label
                key={field.name}
                style={{
                  display: "block",
                  color: "#0B2D4B",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                {field.label}
                <input
                  required
                  name={field.name}
                  type={field.type || "text"}
                  min={field.type === "number" ? "0" : undefined}
                  step={field.name === "basePrice" ? "0.01" : "1"}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  style={{ ...inputStyle, marginTop: "8px" }}
                />
              </label>
            ))}
          </div>

          {!item && (
            <label
              style={{
                display: "block",
                marginTop: "18px",
                color: "#0B2D4B",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              رابط صورة القطعة
             <input
  name="previewImage"
  type="file"
  accept="image/png,image/jpeg,image/webp"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (file) {
      setForm((prev) => ({
        ...prev,
        previewImage: file,
      }));
    }
  }}
/>
            </label>
          )}

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "22px",
              color: "#0B2D4B",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            <input
              type="checkbox"
              name="isAvailable"
              checked={form.isAvailable}
              onChange={handleChange}
              style={{ width: "18px", height: "18px", accentColor: "#0087B5" }}
            />
            القطعة متوفرة
          </label>

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "26px",
              paddingTop: "18px",
              borderTop: "1px solid #DDE2E8",
            }}
          >
            <button
              type="submit"
              disabled={loading}
              className="button button-primary"
              style={{ background: "#F57C00", borderColor: "#F57C00" }}
            >
              {loading ? "جارٍ الحفظ..." : item ? "حفظ التعديلات" : "إضافة القطعة"}
            </button>

            <button
              type="button"
              className="button button-secondary"
              onClick={onClose}
              disabled={loading}
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}