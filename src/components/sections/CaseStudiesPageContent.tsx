"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CaseStudyArticleView } from "@/components/sections/CaseStudyArticleView";
import { StoryCarousel, type StoryCarouselItem } from "@/components/sections/StoryCarousel";
import { caseStudies } from "@/content/caseStudies";

const BASE_TITLE = "Case Studies · UTMT Society";
const CS_STORAGE_KEY = "utmt-case-studies-active-index";

const CARD_IMAGE_POSITIONS: Record<string, string> = {
  "cs-01": "50% 14%",
  "cs-02": "50% 18%",
  "cs-03": "50% 10%",
  "cs-04": "50% 12%",
  "cs-05": "50% 10%",
  "cs-06": "48% 12%",
};

const caseStudyItems: StoryCarouselItem[] = caseStudies.map((cs, i) => ({
  id: cs.id,
  number: String(i + 1).padStart(2, "0"),
  label: cs.state,
  title: cs.title,
  preview: cs.summary,
  ctaLabel: "Read Case Study",
  href: `#story/${cs.id}`,
  image: {
    src: cs.cardImage.src,
    alt: cs.cardImage.alt,
    position: CARD_IMAGE_POSITIONS[cs.id] ?? "50% 18%",
  },
}));

export function CaseStudiesPageContent() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const listScrollRef = useRef(0);

  const selectedIndex = selectedId ? caseStudies.findIndex((c) => c.id === selectedId) : -1;
  const selectedStudy = selectedIndex >= 0 ? caseStudies[selectedIndex] : null;

  const syncFromHash = useCallback(() => {
    const m = /^#story\/(.+)$/.exec(window.location.hash);
    const id = m ? decodeURIComponent(m[1]) : null;
    const idx = id ? caseStudies.findIndex((c) => c.id === id) : -1;
    if (idx >= 0) {
      setSelectedId(caseStudies[idx].id);
      try {
        sessionStorage.setItem(CS_STORAGE_KEY, String(idx));
      } catch {
        // ignore storage errors
      }
      document.title = `${caseStudies[idx].title} – ${BASE_TITLE}`;
    } else {
      setSelectedId(null);
      document.title = BASE_TITLE;
    }
  }, []);

  useEffect(() => {
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, [syncFromHash]);

  const openStory = (id: string) => {
    listScrollRef.current = window.scrollY;
    window.history.pushState({ fromList: true }, "", `#story/${id}`);
    syncFromHash();
  };

  const backToList = () => {
    if (window.history.state && (window.history.state as { fromList?: boolean }).fromList) {
      window.history.back();
    } else {
      window.history.pushState(null, "", window.location.pathname + window.location.search);
      syncFromHash();
      requestAnimationFrame(() => window.scrollTo(0, listScrollRef.current));
    }
  };

  if (!selectedStudy) {
    return (
      <StoryCarousel
        headingId="cs-title"
        eyebrow="Our Case Studies"
        title="Stories of Change"
        subtitle="Real people. Stronger livelihoods. A healthier environment."
        items={caseStudyItems}
        callout={{
          title: "Discover the impact behind our work",
          description: "See how communities are building sustainable futures.",
          ctaLabel: "Explore Our Programmes",
          ctaHref: "/our-programmes",
        }}
        storageKey={CS_STORAGE_KEY}
        initialIndex={0}
        showEditorialBand
        ariaLabel="Case studies carousel"
        onItemClick={(item, e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          openStory(item.id);
        }}
      />
    );
  }

  const nextIndex = (selectedIndex + 1) % caseStudies.length;
  const nextStudy = caseStudies[nextIndex];

  return (
    <CaseStudyArticleView
      study={selectedStudy}
      index={selectedIndex}
      total={caseStudies.length}
      nextStudy={nextStudy}
      nextIndex={nextIndex}
      onBack={backToList}
      onNavigate={openStory}
    />
  );
}
