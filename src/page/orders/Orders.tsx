import { ClipboardCheck, Plus } from "lucide-react";
import { Button } from "../../components/ui/button";

const Orders = () => {
  return (
    <div className="flex-1 flex flex-col bg-white p-8">
      <h1 className="text-2xl font-semibold text-[#1a1c1e]">Orders</h1>
      
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="bg-[#4355a3] p-4 rounded-md mb-8 relative">
          <ClipboardCheck className="w-16 h-16 text-white" strokeWidth={1.5} />
          <div className="absolute -bottom-1 left-0 right-0 h-2 bg-[#4355a3] [clip-path:polygon(0%_0%,10%_100%,20%_0%,30%_100%,40%_0%,50%_100%,60%_0%,70%_100%,80%_0%,90%_100%,100%_0%)]"></div>
        </div>  
        
        <h2 className="text-xl font-bold text-[#1a1c1e] mb-3">No Orders Yet</h2>
        
        <div className=" mb-8 text-gray-500">
          <p className="text-sm leading-relaxed">
            All the upcoming orders from your store will be visible in this page.
          </p>
          <p className="text-sm leading-relaxed">
            You can add orders by yourself if you sell offline.
          </p>
        </div>
        
        <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-8 py-6 h-auto text-base rounded-md flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add order
        </Button>
      </div>
    </div>
  );
};

export default Orders;
