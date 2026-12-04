import { Order } from "@/services/axios/requests/orders";

const STATUS_STYLES: Record<Order["status"], string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  PAID: "bg-green-100 text-green-700",
  FAILED: "bg-red-100 text-red-700",
  CANCELLED: "bg-grey-100 text-black/60",
};

const STATUS_LABELS: Record<Order["status"], string> = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
};

export function OrderStatusBadge({ status }: { status: Order["status"] }) {
  return (
    <span
      key={status}
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-300 motion-safe:animate-[pulse_0.6s_ease-in-out_1] ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
