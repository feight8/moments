"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { todayDate } from "@/lib/dates";
import { holidayFor, type Holiday } from "@/lib/holidays";

interface CircaLogoProps {
  className?: string;
}

const DEFAULT_LOGO = "/circalogo_transparent.png";

export default function CircaLogo({ className = "" }: CircaLogoProps) {
  const [holiday, setHoliday] = useState<Holiday | null>(() => holidayFor(todayDate()));

  // Re-check on mount: statically rendered pages carry the build-time date.
  useEffect(() => {
    setHoliday(holidayFor(todayDate()));
  }, []);

  // Fall back to the default logo if a holiday image is missing or fails to load.
  const fallback = () => setHoliday(null);

  if (!holiday) {
    return (
      <Image
        src={DEFAULT_LOGO}
        alt="Circa"
        width={320}
        height={320}
        className={`${className} circa-logo`}
        priority
      />
    );
  }

  const alt = `Circa – ${holiday.name}`;

  if (!holiday.logoDark) {
    return (
      <Image src={holiday.logo} alt={alt} width={320} height={320} className={className} priority onError={fallback} />
    );
  }

  return (
    <>
      <Image src={holiday.logo} alt={alt} width={320} height={320} className={`${className} logo-light`} priority onError={fallback} />
      <Image src={holiday.logoDark} alt={alt} width={320} height={320} className={`${className} logo-dark`} priority onError={fallback} />
    </>
  );
}
