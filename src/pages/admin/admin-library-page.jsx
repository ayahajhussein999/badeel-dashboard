import { useState } from "react";
import { Plus, Pencil, Trash2, Package, ImagePlus } from "lucide-react";

import {
  useAdminLibrary,
  useUpdateAdminLibraryItem,
  useCreateAdminLibraryItem,
  useDeleteAdminLibraryItem,
} from "../../hooks/use-dashboard";

import LibraryItemModal from "../../components/admin/library-item-modal";
import ConfirmDeleteModal from "../../components/admin/confirm-delete-modal";

const API_URL = "https://badeelproject-production.up.railway.app";

function getImageUrl(image) {
  if (!image) return "";
  if (image.startsWith("http")) return image;

  return `${API_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

export default function AdminLibraryPage() {
  const { data, isLoading, isError } = useAdminLibrary();

  const updateMutation = useUpdateAdminLibraryItem();
  const createMutation = useCreateAdminLibraryItem();
  const deleteMutation = useDeleteAdminLibraryItem();

  const [adding, setAdding] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [message, setMessage] = useState("");

  const items = Array.isArray(data)
    ? data
    : data?.items ?? data?.data?.items ?? data?.data ?? [];

  const products = Array.isArray(items) ? items : [];

  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    window.setTimeout(() => setMessage(""), 3000);
  };

  const handleSave = async (formData) => {
  try {
    if (editingItem) {
      await updateMutation.mutateAsync({
        id: editingItem.id,
        payload: {
          brand: formData.brand,
          model: formData.model,
          partName: formData.partName,
          recommendedMaterialId: Number(
            formData.recommendedMaterialId
          ),
          isAvailable: formData.isAvailable,
          basePrice: Number(formData.basePrice),
        },
      });

      setEditingItem(null);
      showMessage("تم تعديل بيانات القطعة بنجاح");
    } else {
      const payload = new FormData();

payload.append("brand", formData.brand);
payload.append("model", formData.model);
payload.append("partName", formData.partName);
payload.append("image", formData.previewImage);
payload.append("basePrice", String(formData.basePrice));
payload.append(
  "recommendedMaterialId",
  String(formData.recommendedMaterialId)
);
payload.append("isAvailable", String(formData.isAvailable));

await createMutation.mutateAsync(payload);

setAdding(false);
showMessage("تمت إضافة القطعة بنجاح");
    }
  } catch (error) {
    console.error("Library save error:", error);

    showMessage(
      error.response?.data?.message ||
        "حدث خطأ أثناء حفظ بيانات القطعة",
      "error"
    );
  }
};

  const handleDelete = async () => {
    if (!deletingItem) return;

    try {
      await deleteMutation.mutateAsync(deletingItem.id);
      setDeletingItem(null);
      showMessage("تم حذف القطعة بنجاح");
    } catch (error) {
      console.error("Library delete error:", error);
      showMessage(
        error.response?.data?.message || "حدث خطأ أثناء حذف القطعة",
        "error"
      );
    }
  };

  return (
    <div className="library-page">
      
        
      

      <header className="library-header">
        <div>
          <h1 className="library-title">مكتبة القطع</h1>
          <p className="library-subtitle">
            إدارة وتنظيم القطع المتوفرة في مكتبة بديل
          </p>
        </div>

        <button
          type="button"
          className="library-add-button"
          onClick={() => setAdding(true)}
        >
          <Plus size={19} strokeWidth={2.5} />
          إضافة قطعة جديدة
        </button>
      </header>

      <section className="library-panel">
        <div className="library-panel-heading">
          <h2>القطع المسجلة</h2>
          <span className="library-count">{products.length} قطعة</span>
        </div>

        {isLoading ? (
          <div className="library-empty">جارٍ تحميل مكتبة القطع...</div>
        ) : isError ? (
          <div className="library-empty">
            تعذر تحميل مكتبة القطع. يرجى المحاولة لاحقاً.
          </div>
        ) : products.length === 0 ? (
          <div className="library-empty">
            <Package size={36} />
            <p>لا توجد قطع في المكتبة حالياً</p>
          </div>
        ) : (
          <div className="library-table-wrap">
            <table className="library-table">
              <thead>
                <tr>
                  <th>صورة القطعة</th>
                  <th>اسم القطعة</th>
                  <th>الشركة</th>
                  <th>الموديل</th>
                  <th>المادة</th>
                  <th>السعر</th>
                  <th>الحالة</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>

              <tbody>
                {products.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {item.previewImage ? (
                        <img
                          className="library-image"
                          src={getImageUrl(item.previewImage)}
                          alt={item.partName || "صورة القطعة"}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="library-image-placeholder">
                          <ImagePlus size={23} />
                        </div>
                      )}
                    </td>

                    <td>
                      <span className="library-part-name">
                        {item.partName || item.name || item.title || "—"}
                      </span>
                    </td><td>{item.brand || "—"}</td>
                    <td>{item.model || "—"}</td>
                    <td>
                      {item.recommendedMaterial?.name ||
                        item.material?.name ||
                        "—"}
                    </td>
                    <td>
                      {item.basePrice != null ? `${item.basePrice} $` : "—"}
                    </td>

                    <td>
                      <span
                        className={`library-status ${
                          item.isAvailable ? "available" : "unavailable"
                        }`}
                      >
                        {item.isAvailable ? "متوفرة" : "غير متوفرة"}
                      </span>
                    </td>

                    <td>
                      <div className="library-actions">
                        <button
                          type="button"
                          className="library-action library-edit"
                          title="تعديل القطعة"
                          onClick={() => setEditingItem(item)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="library-action library-delete"
                          title="حذف القطعة"
                          onClick={() => setDeletingItem(item)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <LibraryItemModal
        isOpen={adding || !!editingItem}
        item={editingItem}
        onClose={() => {
          setAdding(false);
          setEditingItem(null);
        }}
        onSubmit={handleSave}
        loading={updateMutation.isPending || createMutation.isPending}
      />

      <ConfirmDeleteModal
        isOpen={!!deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirm={handleDelete}
        loading={deleteMutation.isPending}
      />

      {message && (
        <div
          className="library-toast"
          style={{
            background: message.type === "error" ? "#D63A4F" : "#14A27A",
          }}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}