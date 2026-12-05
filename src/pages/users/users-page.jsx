import { useUsers } from "../../hooks/use-dashboard";

const roleNames = {
  ADMIN: "مدير النظام",
  DESIGNER: "المصمم",
  OPERATOR: "مشغل الطباعة",
};

export default function UsersPage() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers();

  const users = Array.isArray(data)
    ? data
    : data?.users || data?.data || [];

  return (
    <>
      <div className="page-header">
        <div>
          <p className="eyebrow">إدارة النظام</p>
          <h2>إدارة المستخدمين</h2>
          <p className="page-description">
            عرض حسابات فريق العمل ومتابعة صلاحياتهم.
          </p>
        </div>

        <button
          className="button button-primary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "جارٍ التحديث..." : "تحديث القائمة"}
        </button>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>المستخدمون</h3>
          <span className="count-pill">{users.length}</span>
        </div>

        {isLoading ? (
          <div className="empty-state">
            <p>جارٍ تحميل المستخدمين...</p>
          </div>
        ) : isError ? (
          <div className="empty-state">
            <p>
              {error?.response?.data?.message ||
                error?.message ||
                "تعذر تحميل المستخدمين. حاولي مرة أخرى."}
            </p>

            <button
              className="button button-primary"
              onClick={() => refetch()}
            >
              إعادة المحاولة
            </button>
          </div>
        ) : users.length === 0 ? (
          <div className="empty-state">
            <h3>لا يوجد مستخدمون</h3>
            <p>لم يتم العثور على حسابات لعرضها.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>الاسم</th>
                  <th>البريد الإلكتروني</th>
                  <th>الصلاحية</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr key={user.id || user._id || index}>
                    <td>
                      <strong>{user.name || "—"}</strong>
                    </td>

                    <td>{user.email || "—"}</td>

                    <td>
                      <span className="badge">
                        {roleNames[user.role] || user.role || "—"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}