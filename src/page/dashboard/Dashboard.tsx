import RecentTransactions from "../../components/shared/Recenttransaction";
import SalesChart from "../../components/shared/Saleschart";
import StatsCards from "../../components/shared/Statuscard";
import TopProductsByUnits from "../../components/shared/Topproducts";
import TopSellingProducts from "../../components/shared/Topsellingproducts";

export default function DashboardPage() {
  return (
    <main className="flex-1 overflow-y-auto p-6 bg-[#F8F9FB] ">
      <h1 className="text-xl font-bold text-gray-800 mb-5">Dashboard</h1>

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-[1fr_320px] gap-5">
          <div className="flex flex-col gap-5">
            <StatsCards />
            <SalesChart />
          </div>
          <TopSellingProducts />
        </div>

        <div className="grid grid-cols-2 gap-5">
          <RecentTransactions />
          <TopProductsByUnits />
        </div>
      </div>
    </main>
  );
}