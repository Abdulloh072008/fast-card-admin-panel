import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { getProducts, type Product } from "../../api/productAPI";
import type { AppDispatch, RootState } from "../../store/store";
import { Link } from "react-router-dom";

const IMAGE_BASE = "https://fastcard-1-o23z.onrender.com/uploads/";
const FALLBACK = "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=80&q=60";

function getImageUrl(image: string) {
    if (image.startsWith("http")) return image;
    return `${IMAGE_BASE}${image}`;
}

function ProductRow({ product }: { product: Product }) {
    const sales = product.price * product.quantity;
    return (
        <div className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
            <img
                src={getImageUrl(product.image)}
                alt={product.productName}
                className="w-10 h-10 rounded-lg object-cover bg-gray-100 shrink-0"
                onError={(e) => { (e.target as HTMLImageElement).src = FALLBACK; }}
            />
            <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 truncate">{product.productName}</p>
                <p className="text-[11px] text-gray-400">in {product.categoryName}</p>
            </div>
            <div className="text-right shrink-0">
                <p className="text-xs font-semibold text-[#DB4444]">${sales.toLocaleString()}</p>
                <p className="text-[11px] text-gray-400">in sales</p>
            </div>
        </div>
    );
}

export default function TopSellingProducts() {
    const dispatch = useDispatch<AppDispatch>();
    const { products, loading } = useSelector((state: RootState) => state.products);

    useEffect(() => {
        if (products.length === 0) dispatch(getProducts());
    }, [dispatch, products.length]);

    const top5 = products.slice(0, 5);

    return (
        <div className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-700">Top Selling Products</h3>
                <Link to={"/products"}>
                    <button className="flex items-center gap-1 text-xs text-[#DB4444] hover:underline">
                        See All <ArrowRight className="w-3 h-3" />
                    </button>
                </Link>
            </div>

            {loading ? (
                <div className="flex flex-col gap-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <Skeleton className="w-10 h-10 rounded-lg" />
                            <div className="flex-1">
                                <Skeleton className="h-3 w-3/4 mb-1" />
                                <Skeleton className="h-2.5 w-1/2" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div>
                    {top5.map((product) => (
                        <ProductRow key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}