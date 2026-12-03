import { NavLink, Outlet } from "react-router";

const tabClass = ({ isActive }) =>
  `rounded-md border px-4 py-2 text-sm font-medium ${
    isActive
      ? "border-indigo-600 bg-indigo-600 text-white"
      : "bg-white text-gray-700 hover:bg-gray-100"
  }`;

const AdminLayout = () => (
  <div>
    <h1 className="text-2xl font-bold text-gray-800">Admin panel</h1>
    <div className="mb-6 mt-4 flex gap-2">
      <NavLink to="/admin/products" className={tabClass}>
        Products
      </NavLink>
      <NavLink to="/admin/orders" className={tabClass}>
        Orders
      </NavLink>
    </div>
    <Outlet />
  </div>
);

export default AdminLayout;
