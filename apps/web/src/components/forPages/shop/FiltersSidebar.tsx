"use client";

import { useFilterFields } from "@/hook/useFilterFields";
import { FiltersFields } from "./FiltersFields";

export function FiltersSidebar() {
  const fields = useFilterFields();

  return (
    <aside className="hidden lg:block border border-black/10 rounded-[20px] p-6 bg-white h-fit">
      <div className="flex items-center justify-between pb-5 border-b border-black/10">
        <h2 className="text-xl font-bold tracking-tight text-black">Filters</h2>
      </div>
      <FiltersFields fields={fields} />
    </aside>
  );
}
