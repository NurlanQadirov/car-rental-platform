"use client";

import {
  Award,
  BadgeCheck,
  Banknote,
  CalendarCheck,
  Car,
  CarFront,
  Clock,
  CreditCard,
  Fuel,
  Gauge,
  Headphones,
  Heart,
  Key,
  MapPin,
  Phone,
  Plane,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Users,
  Wallet,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Xidmət ikonu.
 *
 * Admin paneldə `Service.icon` sahəsinə ya Lucide ikonunun adı ("ShieldCheck"),
 * ya da yüklənmiş şəklin yolu ("/uploads/...") yazıla bilir. Bu komponent hər iki
 * halı eyni ölçüdə render edir — kartın vizual görünüşü dəyişmir.
 *
 * `lucide-react`-dən adla dinamik import EDİLMİR: aşağıdakı sabit xəritə
 * tree-shaking-i qoruyur (bütün ikon kitabxanası bundle-a düşmür).
 */
const ICONS: Record<string, LucideIcon> = {
  Award,
  BadgeCheck,
  Banknote,
  CalendarCheck,
  Car,
  CarFront,
  Clock,
  CreditCard,
  Fuel,
  Gauge,
  Headphones,
  Heart,
  Key,
  MapPin,
  Phone,
  Plane,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Users,
  Wallet,
  Wrench,
  Zap,
};

/** İkon adı tanınmırsa istifadə olunan ehtiyat ikon. */
const FALLBACK: LucideIcon = Sparkles;

type ServiceIconProps = {
  /** Lucide adı ("ShieldCheck") və ya şəkil yolu ("/uploads/a.svg"). */
  name: string;
  size?: number;
  className?: string;
};

function isImagePath(value: string): boolean {
  return value.startsWith("/") || value.startsWith("http");
}

export default function ServiceIcon({ name, size = 28, className }: ServiceIconProps) {
  if (isImagePath(name)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={name}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        className={className}
        style={{ width: size, height: size, objectFit: "contain" }}
      />
    );
  }

  const Icon = ICONS[name] ?? FALLBACK;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
