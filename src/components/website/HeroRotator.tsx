"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { COMPANY, GROUP_BRANDS } from "@/lib/brand";

export type HeroSlide = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  fit: "cover" | "contain";
};

const INTERVAL_MS = 6000;

export function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const slide = slides[active] ?? slides[0];

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slide) return null;

  return (
    <section className="home-hero">
      <div className="site-container home-hero__grid">
        <div className="home-hero__copy">
          <p className="home-hero__kicker">{COMPANY.legalName} · Noida</p>
          <h1>{COMPANY.tradeName}</h1>
          <p className="home-hero__line">Three brands. One factory. India&apos;s electric future.</p>
          <p className="home-hero__text">
            Electric scooters, lithium battery packs, and mobility electronics — manufactured
            together from Sector 63A.
          </p>
          <div className="home-hero__actions">
            <Link href="/products" className="btn btn--primary">
              Explore Products
            </Link>
            <Link href="/brands" className="btn btn--outline-light">
              Our Brands
            </Link>
          </div>
          <ul className="home-hero__brands">
            {GROUP_BRANDS.map((brand) => (
              <li key={brand.id}>{brand.name}</li>
            ))}
          </ul>
        </div>

        <div className="home-hero__stage">
          <div className={`home-hero__frame home-hero__frame--${slide.fit}`}>
            {slides.map((item, index) => (
              <div
                key={item.src}
                className={`home-hero__slide ${index === active ? "is-active" : ""}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  priority={index === 0}
                  className={`home-hero__img home-hero__img--${item.fit}`}
                  sizes="(max-width: 900px) 100vw, 540px"
                />
              </div>
            ))}
            <p className="home-hero__caption">
              <span>{String(active + 1).padStart(2, "0")}</span>
              {slide.caption}
            </p>
          </div>

          <div className="home-hero__tabs" role="tablist" aria-label="Hero scenes">
            {slides.map((item, index) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={index === active}
                className={`home-hero__tab ${index === active ? "is-active" : ""}`}
                onClick={() => setActive(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
