import { Link } from "react-router";

const NotFound = () => (
  <div className="py-20 text-center">
    <h1 className="text-5xl font-bold text-gray-800">404</h1>
    <p className="mt-2 text-gray-600">This page does not exist.</p>
    <Link to="/" className="mt-4 inline-block font-medium text-indigo-600">
      Back to home
    </Link>
  </div>
);

export default NotFound;
