import DashboardLayout from "./DashboardLayout";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-slate-900 mb-4">
        Dashboard
      </h1>

      <p className="text-slate-600">
        Bienvenue dans votre espace privé.
      </p>
    </DashboardLayout>
  );
}
