import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  useOperatorOrderDetails,
  useStartOperatorPrint,
  useCompleteOperatorPrint,
  useShipOperatorOrder,
  useDeliverOperatorOrder,
} from "../../hooks/use-dashboard";

export default function OperatorOrderDetailsPage() {
  const { id } = useParams();

  const [printerName, setPrinterName] = useState("");
  const [jobId, setJobId] = useState("");
  const [qcPassed, setQcPassed] = useState(true);
  const [measuredDims, setMeasuredDims] = useState("");
  const [failureReason, setFailureReason] = useState("");
  const [qcNotes, setQcNotes] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
  } = useOperatorOrderDetails(id);

  const startPrint = useStartOperatorPrint();
  const completePrint = useCompleteOperatorPrint();
  const shipOrder = useShipOperatorOrder();
  const deliverOrder = useDeliverOperatorOrder();

  const order = data?.data || data?.order || data;

  function handleStartPrint() {
    if (!printerName.trim()) {
      alert("يرجى إدخال اسم الطابعة");
      return;
    }

    startPrint.mutate(
      { id, printerName: printerName.trim() },
      {
        onSuccess: (result) => {
          console.log("Print started:", result);
          alert(
            "تم إرسال طلب بدء الطباعة. راجعي Console لمعرفة رقم مهمة الطباعة."
          );
        },
        onError: (err) => {
          alert(
            err?.response?.data?.message || "تعذر بدء الطباعة"
          );
        },
      }
    );
  }

  function handleCompletePrint() {
    if (!jobId.trim()) {
      alert("يرجى إدخال رقم مهمة الطباعة");
      return;
    }

    completePrint.mutate(
      {
        jobId: jobId.trim(),
        payload: {
          qcPassed,
          measuredDims,
          failureReason,
          qcNotes,
        },
      },
      {
        onSuccess: () => {
          alert("تم إرسال نتيجة فحص الجودة وإنهاء الطباعة");
        },
        onError: (err) => {
          alert(
            err?.response?.data?.message ||
              "تعذر إنهاء الطباعة"
          );
        },
      }
    );
  }

  function handleShip() {
    if (!window.confirm("هل تريدين تأكيد شحن الطلب؟")) return;

    shipOrder.mutate(id, {
      onSuccess: () => alert("تم شحن الطلب بنجاح"),
      onError: (err) =>
        alert(
          err?.response?.data?.message || "تعذر شحن الطلب"
        ),
    });
  }

  function handleDeliver() {
    if (!window.confirm("هل تريدين تأكيد تسليم الطلب؟")) return;

    deliverOrder.mutate(id, {
      onSuccess: () => alert("تم تسليم الطلب بنجاح"),
      onError: (err) =>
        alert(
          err?.response?.data?.message || "تعذر تسليم الطلب"
        ),
    });
  }

  if (isLoading) {
    return (
      <div className="empty-state">
        جارٍ تحميل التفاصيل...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="empty-state">
        {error?.response?.data?.message ||
          error?.message ||
          "تعذر تحميل تفاصيل الطلب"}
      </div>
    );
  }

  return (
    <>
      <div className="page-header">
        <div>
          <p className="eyebrow">إدارة الإنتاج</p>
          <h2>تفاصيل طلب الطباعة</h2>
          <p className="page-description">
            مراجعة بيانات الطلب وإدارة الطباعة وفحص الجودة والشحن.
          </p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>بيانات الطلب</h3>
        </div>

        <pre dir="ltr">
          {JSON.stringify(order, null, 2)}
        </pre>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h3>بدء الطباعة</h3>
        </div>

        <div className="form-group">
          <label>اسم الطابعة</label>
          <input
            value={printerName}
            onChange={(e) => setPrinterName(e.target.value)}
            placeholder="أدخل اسم الطابعة"
          />
        </div><button
          className="button button-primary"
          onClick={handleStartPrint}
          disabled={startPrint.isPending}
        >
          {startPrint.isPending
            ? "جارٍ بدء الطباعة..."
            : "بدء الطباعة"}
        </button>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h3>فحص الجودة وإنهاء الطباعة</h3>
        </div>

        <div className="form-group">
          <label>رقم مهمة الطباعة (Job ID)</label>
          <input
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
            placeholder="أدخل رقم مهمة الطباعة"
          />
        </div>

        <div className="form-group">
          <label>نتيجة فحص الجودة</label>
          <select
            value={qcPassed ? "true" : "false"}
            onChange={(e) =>
              setQcPassed(e.target.value === "true")
            }
          >
            <option value="true">اجتازت الفحص</option>
            <option value="false">لم تجتز الفحص</option>
          </select>
        </div>

        <div className="form-group">
          <label>الأبعاد المقاسة</label>
          <input
            value={measuredDims}
            onChange={(e) => setMeasuredDims(e.target.value)}
            placeholder="أدخل الأبعاد المقاسة"
          />
        </div>

        <div className="form-group">
          <label>سبب الفشل</label>
          <textarea
            value={failureReason}
            onChange={(e) => setFailureReason(e.target.value)}
            placeholder="سبب الفشل إن وجد"
          />
        </div>

        <div className="form-group">
          <label>ملاحظات فحص الجودة</label>
          <textarea
            value={qcNotes}
            onChange={(e) => setQcNotes(e.target.value)}
            placeholder="أدخل ملاحظات الفحص"
          />
        </div>

        <button
          className="button button-primary"
          onClick={handleCompletePrint}
          disabled={completePrint.isPending}
        >
          {completePrint.isPending
            ? "جارٍ إنهاء الطباعة..."
            : "حفظ نتيجة الفحص وإنهاء الطباعة"}
        </button>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <h3>الشحن والتسليم</h3>
        </div>

        <button
          className="button button-primary"
          onClick={handleShip}
          disabled={shipOrder.isPending}
        >
          {shipOrder.isPending
            ? "جارٍ الشحن..."
            : "تأكيد الشحن"}
        </button>

        <button
          className="button button-primary"
          onClick={handleDeliver}
          disabled={deliverOrder.isPending}
        >
          {deliverOrder.isPending
            ? "جارٍ التسليم..."
            : "تأكيد التسليم"}
        </button>
      </section>
    </>
  );
}