import { useAuth } from "../hooks/useAuth";

const Profile = () => {
  const { user } = useAuth();
  return (
    <div className="max-w-md rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="mb-4 text-2xl font-bold text-gray-800">My profile</h1>
      <p className="text-sm text-gray-700">
        <span className="font-semibold">Name:</span> {user.name}
      </p>
      <p className="text-sm text-gray-700">
        <span className="font-semibold">Email:</span> {user.email}
      </p>
      <p className="text-sm text-gray-700">
        <span className="font-semibold">Role:</span> {user.role}
      </p>
    </div>
  );
};

export default Profile;
