import MainLayout from "../../layouts/MainLayout";
import PageHeader from "../../components/common/PageHeader";

function Dashboard() {
  return (
    <MainLayout>
      <PageHeader
        title="Dashboard"
        description="Overview of your workspace and activity."
      />

      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          Welcome to AccessControl
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Your dashboard layout is ready. Analytics and activity
          widgets will be added in the next stage.
        </p>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
