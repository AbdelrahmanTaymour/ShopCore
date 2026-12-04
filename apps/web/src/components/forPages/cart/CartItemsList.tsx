import { CartItem } from "@/services/redux/slice/cartSlice";
import { CartItemRow } from "./CartItemRow";

export function CartItemsList({ items }: { items: CartItem[] }) {
  return (
    <section
      aria-label="Cart items"
      className="lg:col-span-7 border border-black/10 rounded-[20px] p-3.5 sm:p-6 bg-white"
    >
      <ul className="divide-y divide-black/10">
        {items.map((item) => (
          <CartItemRow
            key={`${item.productId}-${item.size ?? ""}-${item.color ?? ""}`}
            item={item}
          />
        ))}
      </ul>
    </section>
  );
}
