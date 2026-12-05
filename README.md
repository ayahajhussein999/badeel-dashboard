# Furniture Dashboard Training UI

واجهة Dashboard جاهزة للطلاب، بدون ربط API.

## المطلوب من الطلاب

يربطوا بأنفسهم:

```text
GET Products
POST Product
GET Product By ID
PATCH Product
DELETE Product

GET Categories
POST Category
GET Category By ID
PATCH Category
DELETE Category
```

باستخدام:

```text
Axios
React Query
useQuery
useMutation
invalidateQueries
```

## مهم

حالياً صفحات الليست تستخدم:

```js
const products = [];
```

و:

```js
const categories = [];
```

ما في hooks جاهزة وما في API functions جاهزة.

صفحات Add/Edit تستخدم نفس الـForm component:

```text
ProductForm
├── AddProductPage
└── EditProductPage

CategoryForm
├── AddCategoryPage
└── EditCategoryPage
```

الفورمات UI فقط، وما فيها GET / POST / PATCH.

## Layout

الـDashboard مبني Flex:

```text
dashboard-shell
├── Sidebar
└── dashboard-main
    ├── Topbar
    └── outlet-scroll
        └── Outlet
```

على Desktop:

```text
Sidebar ثابتة
Topbar ثابت
Scroll فقط ضمن Outlet
```

## Run

```bash
npm install
npm run dev
```
