import Link from "next/link";
import { gallery1, gallery2, gallery3, gallery4 } from "../../../../public/img";
import Image, { StaticImageData } from "next/image";
import { BigHeading, Section } from "@/components";

export type GalleryItemsType = {
  alt: string;
  href: string;
  title: string;
  src: StaticImageData;
  parentClassName: string;
};

const galleryItems: GalleryItemsType[] = [
  {
    src: gallery1,
    title: "Casual",
    parentClassName: "col-span-1",
    alt: "Casual",
    href: "/shop?dressStyle=Casual",
  },
  {
    src: gallery2,
    title: "Formal",
    parentClassName: "col-span-2",
    alt: "Formal",
    href: "/shop?dressStyle=Formal",
  },
  {
    src: gallery3,
    title: "Party",
    parentClassName: "col-span-2",
    alt: "Party",
    href: "/shop?dressStyle=Party",
  },
  {
    src: gallery4,
    title: "Gym",
    parentClassName: "col-span-1",
    alt: "Gym",
    href: "/shop?dressStyle=Gym",
  },
];

export function DressStyleSection() {
  return (
    <Section>
      <div className="flex flex-col items-center gap-9 rounded-2xl bg-grey-100 px-4 py-6 xl:gap-20 xl:rounded-[2.5rem] xl:p-20">
        <BigHeading
          title="Browse by Dress Style"
          tag="h2"
          className="font-integralCF font-black text-3xl md:text-5xl uppercase tracking-tight text-center mb-10 sm:mb-14"
        />

        <div className="grid w-full grid-cols-1 gap-4 *:h-full *:w-full *:overflow-hidden *:rounded-[1.25rem] xl:grid-cols-3">
          {/* Items */}
          {galleryItems.map((item: GalleryItemsType) => (
            <Link
              key={item.title}
              href={item.href}
              className={`${item.parentClassName} relative z-20 max-xl:col-span-1 max-xl:aspect-video`}
            >
              <h3 className="absolute left-5 top-5 z-30 text-2xl font-bold capitalize xl:left-9 xl:top-7 xl:text-4xl">
                {item.title}
              </h3>
              <Image
                src={item.src}
                width={500}
                height={500}
                alt={item.alt}
                draggable={false}
                className="size-full object-cover transition-transform hover:scale-110"
              />
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
