import Image from "next/image";
import { CartItem } from "@/services/redux/slice/cartSlice";

export function CheckoutItemsList({ items }: { items: CartItem[] }) {
  return (
    <section
      aria-label="Items in your order"
      className="lg:col-span-7 border border-black/10 rounded-[20px] p-3.5 sm:p-6 bg-white"
    >
      <ul className="divide-y divide-black/10">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.size ?? ""}-${item.color ?? ""}`}
            className="flex gap-3.5 sm:gap-4 py-4 sm:py-6 first:pt-0 last:pb-0"
          >
            <div className="w-[98px] h-[98px] sm:w-[124px] sm:h-[124px] rounded-xl sm:rounded-[10px] bg-grey-50 flex-shrink-0 flex items-center justify-center overflow-hidden">
              {item.image && (
                <Image
                  src={item.image}
                  alt=""
                  width={124}
                  height={124}
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              )}
            </div>
            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div className="min-w-0">
                <h3 className="font-bold text-[15px] sm:text-xl text-black leading-snug truncate">
                  {item.name}
                </h3>
                {item.size && (
                  <p className="text-xs sm:text-sm text-black/60 mt-0.5 sm:mt-1">
                    Size: <span className="text-black/80">{item.size}</span>
                  </p>
                )}
                {item.color && (
                  <p className="text-xs sm:text-sm text-black/60">
                    Color: <span className="text-black/80">{item.color}</span>
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between mt-2 sm:mt-3">
                <span className="text-xs sm:text-sm text-black/60">
                  Qty: {item.quantity}
                </span>
                <span className="font-bold text-lg sm:text-2xl text-black tracking-tight">
                  ${item.price * item.quantity}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
