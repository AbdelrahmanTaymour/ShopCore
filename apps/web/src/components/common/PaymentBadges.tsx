import Image from "next/image";
import {
  applePay,
  googlePay,
  mastercard,
  paypal,
  visa,
} from "../../../public/img";

type cardsType = {
  src: string;
  title: string;
};
export const cards: cardsType[] = [
  { src: visa, title: "Visa" },
  { src: mastercard, title: "MasterCard" },
  { src: paypal, title: "PayPal" },
  { src: applePay, title: "Apple Pay" },
  { src: googlePay, title: "Google Pay" },
];

export function PaymentBadges() {
  return (
    <div className="flex items-center space-x-2">
      {cards.map((item) => (
        <div
          className="h-7 px-2.5 bg-white rounded border border-black/10 flex items-center justify-center text-[10px] font-bold text-black/70"
          key={item.title}
        >
          <Image
            src={item.src}
            alt={item.title}
            width={50}
            height={50}
            className="size-6 object-scale-down xl:size-7"
          />
        </div>
      ))}
    </div>
  );
}
