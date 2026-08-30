"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const events = [
  {
    year: "1980",
    title: "The Founding",
    color: "#f59e0b",
    description:
      "Chief Emmanuel Olatunji Adesoye establishes Okin Industries in Ijagbo, Kwara State. The iconic Coaster biscuit rolls off the production line for the first time, capturing the hearts of Nigerian families across the nation.",
  },
  {
    year: "1980s–90s",
    title: "Heritage Years",
    color: "#7baed4",
    description:
      "Okin Biscuits becomes a household staple in Nigeria. The Coaster biscuit is synonymous with childhood — packed in school lunch boxes, shared at family gatherings, and savoured as a cherished daily treat by millions.",
  },
  {
    year: "2009",
    title: "The Long Pause",
    color: "#881337",
    description:
      "Production is suspended after 29 years of operation. Fans across the country mourn the absence of their beloved biscuit. The factory gates close, but the memories — and the recipe — endure.",
  },
  {
    year: "2026",
    title: "The Revival",
    color: "#1d3c6a",
    description:
      "After a 17-year hiatus, Okin Biscuits returns with a fully modernised factory in Ijagbo. A new generation of Nigerians meets the legend their parents and grandparents cherished — and the taste is exactly as remembered.",
  },
];

export default function HistoryTimeline() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="story" className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#881337] font-semibold text-sm uppercase tracking-widest">
            Our Heritage
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-[#1d3c6a]">
            A Legacy Written in Crumbs
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Over four decades of flavour, family, and resilience — the Okin
            story is Nigeria&apos;s story.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

          <div className="space-y-8">
            {events.map((event, idx) => {
              const isRight = idx % 2 === 1;
              const isOpen = expanded === idx;

              return (
                <div
                  key={idx}
                  className={`relative flex items-start gap-6 sm:gap-0 ${
                    isRight ? "sm:flex-row-reverse" : "sm:flex-row"
                  }`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-8 sm:left-1/2 w-4 h-4 rounded-full border-4 border-white shadow -translate-x-1/2 mt-5 z-10"
                    style={{ backgroundColor: event.color }}
                  />

                  {/* Card — offset for alternating layout */}
                  <div
                    className={`ml-16 sm:ml-0 sm:w-5/12 ${
                      isRight ? "sm:mr-auto sm:pr-8" : "sm:ml-auto sm:pl-8"
                    }`}
                  >
                    <button
                      className="w-full text-left"
                      onClick={() => setExpanded(isOpen ? null : idx)}
                    >
                      <div
                        className="rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow cursor-pointer"
                        style={{ borderLeft: `4px solid ${event.color}` }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span
                              className="text-xs font-bold uppercase tracking-widest"
                              style={{ color: event.color }}
                            >
                              {event.year}
                            </span>
                            <h3 className="text-[#1d3c6a] font-bold text-lg mt-0.5">
                              {event.title}
                            </h3>
                          </div>
                          {isOpen ? (
                            <ChevronUp
                              size={18}
                              className="text-gray-400 shrink-0"
                            />
                          ) : (
                            <ChevronDown
                              size={18}
                              className="text-gray-400 shrink-0"
                            />
                          )}
                        </div>
                        {isOpen && (
                          <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                            {event.description}
                          </p>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
