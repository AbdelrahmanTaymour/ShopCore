import Image from "next/image";
import { brands } from "../../../../public/img";

export function BrandStrip() {
  return (
    <section className="bg-black py-9 px-4">
      <div className="max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-8 md:gap-12">
        {brands.map((item) => (
          <div key={item.title}>
            <Image
              src={item.src}
              width={150}
              height={150}
              alt={item.title}
              title={item.title}
              className="h-4 w-14 object-scale-down opacity-95 xl:h-9 xl:w-36"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
