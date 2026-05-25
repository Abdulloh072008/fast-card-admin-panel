import { getImageUrl } from "../../utils/image";

const topProducts = [
  {
    name: "Men Divy Hoodie",
    price: "$79.90",
    units: 204,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=80&q=60",
  },
  {
    name: "Women Striped T-Shirt",
    price: "$34.90",
    units: 155,
    img: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=80&q=60",
  },
  {
    name: "White T-Shirt",
    price: "$40.90",
    units: 120,
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=80&q=60",
  },
  {
    name: "Men Classic Hoodie",
    price: "$49.00",
    units: 204,
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?auto=format&fit=crop&w=80&q=60",
  },
  {
    name: "Women Red T-Shirt",
    price: "$34.90",
    units: 155,
    img: "https://images.unsplash.com/photo-1485218126466-34e6392ec754?auto=format&fit=crop&w=80&q=60",
  },
];

export default function TopProductsByUnits() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Top Products by Units Sold</h3>
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left text-[11px] font-medium text-gray-400 pb-2.5">Name</th>
            <th className="text-left text-[11px] font-medium text-gray-400 pb-2.5">Price</th>
            <th className="text-right text-[11px] font-medium text-gray-400 pb-2.5">Units</th>
          </tr>
        </thead>
        <tbody>
          {topProducts.map((p) => (
            <tr key={p.name} className="border-b border-gray-50 last:border-0">
              <td className="py-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src={getImageUrl(p.img)}
                    alt={p.name}
                    className="w-8 h-8 rounded-lg object-cover bg-gray-100 shrink-0"
                  />
                  <span className="text-xs font-medium text-gray-700">{p.name}</span>
                </div>
              </td>
              <td className="py-2.5 text-xs text-gray-400">{p.price}</td>
              <td className="py-2.5 text-xs text-gray-700 text-right">{p.units}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}