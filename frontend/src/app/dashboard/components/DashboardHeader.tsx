interface Props {
  role: string | null;
  onLogout: () => void;
}

export default function DashboardHeader({ role, onLogout }: Props) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{role} Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage your active tasks and assignments.</p>
      </div>
      <button
        onClick={onLogout}
        className="text-red-600 hover:bg-red-50 font-medium px-4 py-2 rounded-lg transition-colors"
      >
        Logout
      </button>
    </div>
  );
}
