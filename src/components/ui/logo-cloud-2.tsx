import * as React from "react";
import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Logo = {
  src: string;
  alt: string;
  imgClassName?: string;
  width?: number;
  height?: number;
};

const LOGOS: Logo[] = [
  {
    src: "/logos/pelindo.webp",
    alt: "PT Pelindo Terminal Petikemas",
    imgClassName: "max-h-8 sm:max-h-9",
  },
  {
    src: "/logos/bi.webp",
    alt: "Bank Indonesia",
    imgClassName: "max-h-8 sm:max-h-9",
  },
  {
    src: "/logos/bangkit.webp",
    alt: "Bangkit Academy",
    imgClassName: "max-h-14 sm:max-h-16",
  },
  {
    src: "/logos/imersa.webp",
    alt: "PT Imersa Solusi Teknologi",
    imgClassName: "max-h-9 sm:max-h-11",
  },
  {
    src: "/logos/paragon.webp",
    alt: "ParagonCorp",
    imgClassName: "max-h-6 sm:max-h-7",
  },
  {
    src: "/logos/upn.webp",
    alt: 'UPN "Veteran" Jawa Timur',
    imgClassName: "max-h-14 sm:max-h-16",
  },
  {
    src: "/logos/angkasa.webp",
    alt: "Angkasa Agency Group",
    imgClassName: "max-h-12 sm:max-h-14",
  },
  {
    src: "/logos/genbi.webp",
    alt: 'GenBI UPN "Veteran" Jawa Timur',
    imgClassName: "max-h-14 sm:max-h-16",
  },
  {
    src: "/logos/idx.webp",
    alt: "Indonesia Stock Exchange (IDX)",
    imgClassName: "max-h-14 sm:max-h-16",
  },
  {
    src: "/logos/kiwoom.webp",
    alt: "Kiwoom Sekuritas Indonesia",
    imgClassName: "max-h-8 sm:max-h-10",
  },
  {
    src: "/logos/telkom.webp",
    alt: "Telkom Indonesia",
    imgClassName: "max-h-12 sm:max-h-14",
  },
  {
    src: "/logos/novo-club.webp",
    alt: "Novo Club by ParagonCorp",
    imgClassName: "max-h-11 sm:max-h-12",
  },
  {
    src: "/logos/yri.webp",
    alt: "Youth Ranger Indonesia",
    imgClassName: "max-h-9 sm:max-h-10",
  },
  {
    src: "/logos/trash-ranger.webp",
    alt: "TrashRanger.id",
    imgClassName: "max-h-14 sm:max-h-16",
  },
  {
    src: "/logos/perbanas.webp",
    alt: "Universitas Hayam Wuruk Perbanas Surabaya",
    imgClassName: "max-h-10 sm:max-h-11",
  },
];

type LogoCloudProps = React.ComponentProps<"div">;

export function LogoCloud({ className, ...props }: LogoCloudProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-y border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950",
        className
      )}
      {...props}
    >
      {/* Soft left/right fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-14 sm:w-28 bg-gradient-to-r from-white dark:from-neutral-950 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-14 sm:w-28 bg-gradient-to-l from-white dark:from-neutral-950 to-transparent"
      />

      <div className="animate-marquee flex items-stretch">
        {[...LOGOS, ...LOGOS].map((logo, idx) => (
          <LogoCard
            key={`${logo.alt}-${idx}`}
            logo={logo}
            className={cn(
              "relative shrink-0 w-[195px] sm:w-[235px] border-r border-neutral-200 dark:border-neutral-800",
              idx % 2 === 0
                ? "bg-neutral-100/75 dark:bg-neutral-900/60"
                : "bg-white dark:bg-neutral-950"
            )}
          >
            {idx % 2 === 0 && (
              <PlusIcon
                className="-right-[10.5px] top-1/2 -translate-y-1/2 absolute z-10 size-5 text-orange-500/75"
                strokeWidth={1.25}
              />
            )}
          </LogoCard>
        ))}
      </div>
    </div>
  );
}

type LogoCardProps = React.ComponentProps<"div"> & {
  logo: Logo;
};

function LogoCard({ logo, className, children, ...props }: LogoCardProps) {
  return (
    <div
      className={cn(
        "group flex flex-col items-center justify-center px-5 py-5 sm:py-6 text-center transition-colors hover:bg-orange-50/70 dark:hover:bg-orange-950/20 min-h-[104px] sm:min-h-[116px]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 dark:bg-white/95 dark:px-3.5 dark:py-2 dark:shadow-sm">
        <img
          alt={logo.alt}
          title={logo.alt}
          loading="lazy"
          className={cn(
            "pointer-events-none w-auto max-w-[145px] sm:max-w-[170px] object-contain select-none",
            logo.imgClassName
          )}
          height={logo.height}
          src={logo.src}
          width={logo.width}
        />
      </div>
      {children}
    </div>
  );
}
