import Link from "next/link";
import { BigHeading, Button, Section } from "@/components";
import { bannerImg, starIcon } from "../../../../public/img";
import Image from "next/image";

const stats = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

export function Hero() {
  return (
    <Section
      parentClassName="bg-grey-50 relative"
      sectionClassName="flex h-auto flex-col xl:flex-row"
    >
      {/* LEFT */}
      <div className="mt-9 flex flex-col items-start gap-6 xl:w-1/2">
        <BigHeading
          tag="h1"
          title="FIND CLOTHES THAT MATCHES YOUR STYLE"
          className="text-left text-4xl xl:text-7xl"
        />

        <p className="text-black/60 max-xl:leading-5 xl:w-11/12">
          Browse through our diverse range of meticulously crafted garments,
          designed to bring out your individuality and cater to your sense of
          style.
        </p>

        <Link href="/shop" className="max-xl:w-full">
          <Button bgColor="dark" className="w-full">
            Shop Now
          </Button>
        </Link>

        <div className="mb-16 mt-9 grid grid-cols-2 gap-3 *:grid *:gap-1 max-xl:mx-auto max-xl:text-center xl:flex xl:grid-cols-3 xl:gap-5 xl:*:px-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={
                i === 0
                  ? "max-xl:border-r max-xl:pr-5 xl:!pl-0"
                  : i === 1
                    ? "xl:border-x border-black/10"
                    : "max-xl:col-span-2 max-xl:justify-center"
              }
            >
              <span className="text-2xl font-extrabold xl:text-4xl xl:font-bold">
                {stat.value}
              </span>
              <span className="max-xl:text-xs text-black/50">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative flex justify-end max-xl:-mt-10 xl:w-1/2">
        {/* BANNER */}
        <Image
          src={bannerImg}
          alt="Banner"
          width={999}
          height={999}
          draggable={false}
          className="bottom-0 xl:absolute xl:size-[37.5rem]"
        />

        {/* STAR ICON */}
        <Image
          src={starIcon}
          alt="star"
          width={100}
          height={100}
          draggable={false}
          className="absolute top-7 aspect-square max-xl:right-4 max-xl:size-16 xl:top-24"
        />
        <Image
          src={starIcon}
          alt="star"
          width={50}
          height={50}
          draggable={false}
          className="absolute left-6 top-28 aspect-square max-xl:size-9 xl:left-20 xl:top-72"
        />
      </div>
    </Section>
  );
}
