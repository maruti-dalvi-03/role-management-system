
import DashboardLayout from "../components/layout/DashboardLayout";

function MainLayout({ children }) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}

export default MainLayout;
