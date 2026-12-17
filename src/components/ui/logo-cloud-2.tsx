import * as React from "react";
import { PlusIcon, Cpu, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type Logo = {
  src?: string;
  alt: string;
  name?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  imgClassName?: string;
  width?: number;
  height?: number;
};

type LogoCloudProps = React.ComponentProps<"div">;

export function LogoCloud({ className, ...props }: LogoCloudProps) {
  return (
    <div
      className={cn(
        "relative grid grid-cols-2 border-x border-neutral-200 dark:border-neutral-800 md:grid-cols-4",
        className
      )}
      {...props}
    >
      <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t border-neutral-200 dark:border-neutral-800" />

      {/* 1. PT Pelindo Terminal Petikemas */}
      <LogoCard
        className="relative border-r border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-900/60"
        logo={{
          src: "/logos/pelindo.png",
          alt: "PT Pelindo Terminal Petikemas",
          imgClassName: "max-h-9 sm:max-h-10",
        }}
      >
        <PlusIcon
          className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-orange-500/80"
          strokeWidth={1.25}
        />
      </LogoCard>

      {/* 2. Bank Indonesia */}
      <LogoCard
        className="border-b border-neutral-200 dark:border-neutral-800 md:border-r"
        logo={{
          src: "/logos/bi.png",
          alt: "Bank Indonesia",
          imgClassName: "max-h-9 sm:max-h-10",
        }}
      />

      {/* 3. Bangkit Academy */}
      <LogoCard
        className="relative border-r border-b border-neutral-200 dark:border-neutral-800 md:bg-neutral-100/80 dark:md:bg-neutral-900/60"
        logo={{
          src: "/logos/bangkit.png",
          alt: "Bangkit Academy",
          imgClassName: "max-h-14 sm:max-h-16",
        }}
      >
        <PlusIcon
          className="-right-[12.5px] -bottom-[12.5px] absolute z-10 size-6 text-orange-500/80"
          strokeWidth={1.25}
        />
        <PlusIcon
          className="-bottom-[12.5px] -left-[12.5px] absolute z-10 hidden size-6 text-orange-500/80 md:block"
          strokeWidth={1.25}
        />
      </LogoCard>

      {/* 4. PT Imersa Solusi Teknologi */}
      <LogoCard
        className="relative border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 md:bg-white dark:bg-neutral-900/60 md:dark:bg-neutral-950"
        logo={{
          src: "/logos/imersa.png",
          alt: "PT Imersa Solusi Teknologi",
          imgClassName: "max-h-10 sm:max-h-12",
        }}
      />

      {/* 5. ParagonCorp */}
      <LogoCard
        className="relative border-r border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 md:border-b-0 md:bg-white dark:bg-neutral-900/60 md:dark:bg-neutral-950"
        logo={{
          src: "/logos/paragon.png",
          alt: "ParagonCorp",
          imgClassName: "max-h-7 sm:max-h-8",
        }}
      >
        <PlusIcon
          className="-right-[12.5px] -bottom-[12.5px] md:-left-[12.5px] absolute z-10 size-6 text-orange-500/80 md:hidden"
          strokeWidth={1.25}
        />
      </LogoCard>

      {/* 6. UPN Veteran Jawa Timur */}
      <LogoCard
        className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 md:border-r md:border-b-0 md:bg-neutral-100/80 dark:md:bg-neutral-900/60"
        logo={{
          src: "/logos/upn.png",
          alt: 'UPN "Veteran" Jawa Timur',
          imgClassName: "max-h-14 sm:max-h-16",
        }}
      />

      {/* 7. Angkasa Agency Group (menunggu logo menyusul) */}
      <LogoCard
        className="border-r border-neutral-200 dark:border-neutral-800"
        logo={{
          name: "Angkasa Agency",
          subtitle: "Co-Founder & CTO",
          alt: "Angkasa Agency Group",
          icon: <Cpu className="h-5 w-5 text-orange-600 dark:text-orange-400" />,
        }}
      />

      {/* 8. GenBI UPNVJT (menunggu logo menyusul) */}
      <LogoCard
        className="bg-neutral-100/80 dark:bg-neutral-900/60"
        logo={{
          name: "GenBI UPNVJT",
          subtitle: "Co-Leader / Vice Chair",
          alt: "Generasi Baru Indonesia UPNVJT",
          icon: <Users className="h-5 w-5 text-orange-600 dark:text-orange-400" />,
        }}
      />

      <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-neutral-200 dark:border-neutral-800" />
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
        "group flex flex-col items-center justify-center bg-white dark:bg-neutral-950 px-4 py-7 sm:py-8 md:p-7 text-center transition-colors hover:bg-orange-50/70 dark:hover:bg-orange-950/20 min-h-[120px] sm:min-h-[132px]",
        className
      )}
      {...props}
    >
      {logo.src ? (
        <div className="flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 dark:bg-white/95 dark:px-3.5 dark:py-2 dark:shadow-sm">
          <img
            alt={logo.alt}
            title={logo.alt}
            className={cn(
              "pointer-events-none w-auto max-w-[155px] sm:max-w-[180px] object-contain select-none",
              logo.imgClassName
            )}
            height={logo.height}
            src={logo.src}
            width={logo.width}
          />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1.5 select-none">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500/10 dark:bg-orange-500/15 border border-orange-500/20 group-hover:scale-105 transition-transform">
              {logo.icon}
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight text-neutral-900 dark:text-white">
              {logo.name}
            </span>
          </div>
          {logo.subtitle && (
            <span className="text-[11px] font-mono tracking-wide text-neutral-500 dark:text-neutral-400">
              {logo.subtitle}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
