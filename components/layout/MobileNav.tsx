"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetClose,
} from "@/components/ui/sheet";

export function MobileNav({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="p-0">
        <div className="border-b border-slate-200 px-6 py-5">
          <p className="text-lg font-bold text-primary">Menu</p>
        </div>
        <nav className="flex flex-col p-4">
          {navItems.map((item) => {
            const active =
              item.path === "/"
                ? pathname === "/"
                : pathname.startsWith(item.path);
            return (
              <SheetClose asChild key={item.path}>
                <Link
                  href={item.path}
                  className={cn(
                    "min-h-[48px] rounded-md px-4 py-3 text-base font-semibold uppercase",
                    active
                      ? "bg-accent text-primary"
                      : "text-primary hover:bg-surface"
                  )}
                >
                  {item.label}
                </Link>
              </SheetClose>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
