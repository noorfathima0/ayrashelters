
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  services,
  getServiceBySlug,
} from "@/data/services";

import { serviceDetails } from "@/data/service-details";

import { ServiceHero } from "@/components/sections/service-detail/service-hero";
import { ServiceOverview } from "@/components/sections/service-detail/service-overview";
import { ServiceScope } from "@/components/sections/service-detail/service-scope";
import { ServiceProcess } from "@/components/sections/service-detail/service-process";
import { ServiceBenefits } from "@/components/sections/service-detail/service-benefits";
import { ServiceCTA } from "@/components/sections/service-detail/service-cta";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

// Static generation

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Service-specific SEO metadata

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {

  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return {
    title: `${service.title} | Ayra Shelters`,

    description: service.description,

    openGraph: {
      title: `${service.title} | Ayra Shelters`,

      description: service.description,

      type: "website",

      images: [
        {
          url: service.image,
          alt: service.title,
        },
      ],
    },
  };
}

// Dynamic service page

export default async function ServicePage({
  params,
}: ServicePageProps) {

  const { slug } = await params;

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const detail = serviceDetails[service.slug];

  return (
    <main className="bg-background services-page">

      {/* 01 — Service Hero */}

      <ServiceHero
        service={service}
        detail={detail}
      />

      <ServiceOverview
      service={service}
      />

      <ServiceScope
      key={`scope-${service.slug}`}
      service={service}
    />

      <ServiceProcess
      key={`process-${service.slug}`}
      service={service}
    />

      <ServiceBenefits
        service={service}
      />

      <ServiceCTA
        service={service}
      />

    </main>
  );
}
