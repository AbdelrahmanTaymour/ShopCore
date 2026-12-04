import Image from "next/image";
import Link from "next/link";
import { facebook, github, instagram, twitter } from "../../../public/img";

type socialsType = {
  src: string;
  href: string;
  title: string;
};

// Social
export const social: socialsType[] = [
  { title: "Twitter", src: twitter, href: "/" },
  { title: "Facebook", src: facebook, href: "/" },
  { title: "Instagram", src: instagram, href: "/" },
  { title: "Github", src: github, href: "/" },
];

export function Social() {
  return (
    <div className="flex gap-2 xl:mt-4">
      {social.map((item) => (
        <Link
          href={item.href}
          key={item.title}
          target="_blank"
          className="rounded-full border-2 bg-light p-2 transition-[filter] hover:invert"
        >
          <Image
            src={item.src}
            width={20}
            height={20}
            alt={item.title}
            title={item.title}
            className="size-4 object-contain"
          />
        </Link>
      ))}
    </div>
  );
}
