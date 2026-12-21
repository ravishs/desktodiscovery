"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import type { BirthdayRecommendation, CountryTravel } from "@/data/travelData";

interface PhotoSlot {
  dataUrl: string;
  caption: string;
}

const REGION_COLORS: Record<string, string> = {
  Europe: "#38bdf8",
  "Southeast Asia": "#34d399",
  "South Asia": "#fbbf24",
  "Middle East & Caucasus": "#fb7185",
  "East Asia": "#a78bfa",
  "Central Asia": "#f97316",
  "Middle East": "#2dd4bf",
};

const ALL_YEARS = [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2022, 2023, 2024, 2025, 2026];
const JUMP_KEYS: (number | "EARLIER")[] = [
  2026, 2025, 2024, 2023, 2022, 2019, 2018, 2017, 2016, 2015, 2014, 2013, "EARLIER",
];
const HIDDEN_TIMELINE_STORAGE_KEY = "atlasHiddenTimelineIdsV2";

export default function TravelAtlas() {
  const [travelData, setTravelData] = useState<CountryTravel[]>([]);
  const [birthdayRecommendations, setBirthdayRecommendations] = useState<BirthdayRecommendation[]>([]);
  const [search, setSearch] = useState("");
  const [quickFilter, setQuickFilter] = useState<"all" | "multi" | "photos" | "2026">("all");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"cards" | "timeline">("cards");
  const [highlightedCountryId, setHighlightedCountryId] = useState<string | null>(null);

  const [couplePhotos, setCouplePhotos] = useState<Record<string, (PhotoSlot | null)[]>>({});
  const [hiddenTimelineIds, setHiddenTimelineIds] = useState<string[]>([]);
  const [customizeTimelineMode, setCustomizeTimelineMode] = useState(false);

  const [pendingUpload, setPendingUpload] = useState<{
    countryId: string;
    slotIndex: number;
  } | null>(null);
  const [lightbox, setLightbox] = useState<{
    countryId: string;
    slotIndex: number;
  } | null>(null);
  const [modalCaption, setModalCaption] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const slotFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/travel-data", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load private travel data");
        return response.json();
      })
      .then((data: { countries: CountryTravel[]; recommendations: BirthdayRecommendation[] }) => {
        if (cancelled) return;
        setTravelData(data.countries);
        setBirthdayRecommendations(data.recommendations);
      })
      .catch(() => {});

    try {
      const savedHidden = window.localStorage.getItem(HIDDEN_TIMELINE_STORAGE_KEY);
      if (savedHidden) setHiddenTimelineIds(JSON.parse(savedHidden) || []);
      const savedPhotos = window.localStorage.getItem("atlasCouplePhotosV8");
      if (savedPhotos) setCouplePhotos(JSON.parse(savedPhotos) || {});
    } catch {}
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const persistPhotos = (next: Record<string, (PhotoSlot | null)[]>) => {
    setCouplePhotos(next);
    try {
      window.localStorage.setItem("atlasCouplePhotosV8", JSON.stringify(next));
    } catch {}
  };

  const persistHidden = (next: string[]) => {
    setHiddenTimelineIds(next);
    try {
      window.localStorage.setItem(HIDDEN_TIMELINE_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const getSlots = (countryId: string): (PhotoSlot | null)[] => {
    return couplePhotos[countryId] || [null, null, null];
  };

  const { countriesWithPhotos, totalPhotos } = useMemo(() => {
    let cCount = 0;
    let pCount = 0;
    travelData.forEach((c) => {
      const slots = couplePhotos[c.id] || [null, null, null];
      const count = slots.filter(Boolean).length;
      if (count > 0) cCount++;
      pCount += count;
    });
    return { countriesWithPhotos: cCount, totalPhotos: pCount };
  }, [couplePhotos, travelData]);

  const { entryCounts, maxYearCount } = useMemo(() => {
    const counts: Record<number, number> = {};
    ALL_YEARS.forEach((y) => (counts[y] = 0));
    travelData.forEach((c) => {
      c.trips.forEach((t) => {
        if (t.year && counts[t.year] !== undefined) counts[t.year]++;
      });
    });
    const max = Math.max(...Object.values(counts), 1);
    return { entryCounts: counts, maxYearCount: max };
  }, [travelData]);

  const sortedRegions = useMemo(() => {
    const map: Record<string, number> = {};
    travelData.forEach((c) => {
      map[c.region] = (map[c.region] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [travelData]);

  const filteredData = useMemo(() => {
    return travelData.filter((item) => {
      if (selectedYear && !item.years.includes(selectedYear)) return false;
      if (selectedRegion && item.region !== selectedRegion) return false;
      if (quickFilter === "multi" && item.trips.length < 2) return false;
      if (
        quickFilter === "photos" &&
        (couplePhotos[item.id] || []).filter(Boolean).length === 0
      ) {
        return false;
      }
      if (quickFilter === "2026" && !item.years.includes(2026)) return false;

      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const allCities = item.trips.flatMap((t) => t.cities).join(" ");
        const allDates = item.trips.map((t) => t.date).join(" ");
        const allYears = item.years.join(" ");
        const hay = `${item.country} ${item.region} ${allCities} ${allDates} ${allYears}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, quickFilter, selectedYear, selectedRegion, couplePhotos, travelData]);

  const { orderedTimelineKeys, timelineByBucket } = useMemo(() => {
    const q = search.toLowerCase().trim();
    const entries: {
      tripId: string;
      countryId: string;
      country: string;
      flag: string;
      region: string;
      date: string;
      year: number | null;
      sortKey: string;
      scope: "intl" | "dom" | "hist";
      cities: string[];
      isHidden: boolean;
    }[] = [];

    filteredData.forEach((item) => {
      item.trips.forEach((trip) => {
        if (hiddenTimelineIds.includes(trip.id) && !customizeTimelineMode) return;
        const tripYears: (number | null)[] =
          trip.years?.length ? trip.years : [trip.year];
        if (selectedYear && !tripYears.includes(selectedYear)) return;
        if (q) {
          const hay = `${item.country} ${item.region} ${trip.date} ${trip.cities.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return;
        }
        tripYears.forEach((year) => {
          entries.push({
            tripId: trip.id,
            countryId: item.id,
            country: item.country,
            flag: item.flag,
            region: item.region,
            date: trip.date,
            year,
            sortKey:
              year !== null && trip.year !== null && year < trip.year
                ? `${year}-12-31`
                : trip.sortKey || "0000-00",
            scope: trip.scope || "intl",
            cities: trip.cities,
            isHidden: hiddenTimelineIds.includes(trip.id),
          });
        });
      });
    });

    const byBucket: Record<string, typeof entries> = {};
    entries.forEach((e) => {
      const key = e.year ? String(e.year) : "EARLIER";
      if (!byBucket[key]) byBucket[key] = [];
      byBucket[key].push(e);
    });

    Object.keys(byBucket).forEach((k) => {
      byBucket[k].sort((a, b) => b.sortKey.localeCompare(a.sortKey));
    });

    const orderedKeys = Object.keys(byBucket).sort((a, b) => {
      if (a === "EARLIER") return 1;
      if (b === "EARLIER") return -1;
      return Number(b) - Number(a);
    });

    return { orderedTimelineKeys: orderedKeys, timelineByBucket: byBucket };
  }, [filteredData, search, selectedYear, hiddenTimelineIds, customizeTimelineMode]);

  const jumpToCountryCard = (countryId: string) => {
    setViewMode("cards");
    setTimeout(() => {
      const el = document.getElementById(`card-${countryId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        setHighlightedCountryId(countryId);
        setTimeout(() => setHighlightedCountryId(null), 1800);
      }
    }, 60);
  };

  const resetAllFilters = () => {
    setSearch("");
    setQuickFilter("all");
    setSelectedYear(null);
    setSelectedRegion(null);
  };

  const compressImage = (file: File, maxWidth = 1000, quality = 0.82): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let w = img.width;
          let h = img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d")?.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = ev.target?.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const triggerSlotUpload = (countryId: string, slotIndex: number) => {
    setPendingUpload({ countryId, slotIndex });
    if (slotFileInputRef.current) {
      slotFileInputRef.current.value = "";
      slotFileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!pendingUpload) return;
    const files = Array.from(e.target.files || []);
    if (files.length === 0) {
      setPendingUpload(null);
      return;
    }

    const { countryId, slotIndex } = pendingUpload;
    const currentSlots = [...getSlots(countryId)];
    let placed = 0;
    const targetIndices = [slotIndex, 0, 1, 2].filter(
      (v, i, arr) => arr.indexOf(v) === i
    );

    for (const file of files) {
      const emptyIdx = targetIndices.find(
        (idx) => !currentSlots[idx] || (idx === slotIndex && placed === 0)
      );
      if (emptyIdx === undefined) break;
      const dataUrl = await compressImage(file);
      currentSlots[emptyIdx] = {
        dataUrl,
        caption: currentSlots[emptyIdx]?.caption || "",
      };
      placed++;
      if (placed >= 3) break;
    }

    if (placed > 0) {
      const next = { ...couplePhotos, [countryId]: currentSlots };
      persistPhotos(next);
      showToast(`Saved ${placed} photo(s)`);
      if (lightbox && lightbox.countryId === countryId) {
        setModalCaption(currentSlots[lightbox.slotIndex]?.caption || "");
      }
    }
    setPendingUpload(null);
  };

  const openLightbox = (countryId: string, slotIndex: number) => {
    const photo = getSlots(countryId)[slotIndex];
    if (!photo) return;
    setLightbox({ countryId, slotIndex });
    setModalCaption(photo.caption || "");
  };

  const buildPlainTextSummary = () => {
    const lines = [
      "DESKTODISCOVERY'S TRAVEL ATLAS (2013–2026)",
      `Total Countries: ${travelData.length} | Cities & Regions: 95+`,
      "",
    ];
    travelData.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.flag} ${item.country} (${item.region})`);
      item.trips.forEach((t) => lines.push(`   - ${t.date}: ${t.cities.join(", ")}`));
    });
    return lines.join("\n");
  };

  const handleCopySummary = () => {
    try {
      navigator.clipboard?.writeText(buildPlainTextSummary());
      showToast("Copied full travel log");
    } catch {
      showToast("Summary ready");
    }
  };

  const handleExportAlbum = () => {
    const blob = new Blob(
      [JSON.stringify({ atlas: "Desktodiscovery’s travel atlas", couplePhotos }, null, 2)],
      { type: "application/json" }
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "desktodiscovery-travel-atlas-album.json";
    a.click();
  };

  const handleImportAlbum = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (parsed && parsed.couplePhotos) {
        persistPhotos(parsed.couplePhotos);
        showToast("Album restored");
      }
    } catch {
      showToast("Invalid JSON file");
    }
  };

  const activeFiltersList: string[] = [];
  if (selectedYear) activeFiltersList.push(`Year: ${selectedYear}`);
  if (selectedRegion) activeFiltersList.push(`Region: ${selectedRegion}`);
  if (quickFilter !== "all") activeFiltersList.push(`Filter: ${quickFilter}`);
  if (search.trim()) activeFiltersList.push(`Search: "${search.trim()}"`);

  const lightboxCountry = lightbox
    ? travelData.find((c) => c.id === lightbox.countryId)
    : null;
  const lightboxPhoto =
    lightbox && lightboxCountry
      ? getSlots(lightbox.countryId)[lightbox.slotIndex]
      : null;

  return (
    <div className="mx-auto max-w-[1360px] px-5 py-6 pb-16">
      {/* Atlas Top Header */}
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-atlas-border pb-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-xl">
            🌍
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-atlas-ink">
              Desktodiscovery’s travel atlas
            </h1>
            <p className="text-xs sm:text-sm text-atlas-muted">
              Google Photos &amp; Shared Albums EXIF Geolocation Archive • 2013–2026
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportAlbum}
            className="rounded-lg border border-atlas-borderStrong bg-atlas-card px-3.5 py-2 text-xs font-semibold text-atlas-ink hover:border-sky-400 hover:bg-atlas-hover"
          >
            Export Album JSON
          </button>
          <label className="cursor-pointer rounded-lg border border-atlas-borderStrong bg-atlas-card px-3.5 py-2 text-xs font-semibold text-atlas-ink hover:border-sky-400 hover:bg-atlas-hover">
            <span>Import Album</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleImportAlbum}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={handleCopySummary}
            className="rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:from-sky-500 hover:to-indigo-500"
          >
            Copy Full Travel Log
          </button>
        </div>
      </header>

      {/* KPI Grid */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-5 shadow-lg">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-atlas-muted">
            <span>Countries Visited</span>
            <span>🌐</span>
          </div>
          <div className="my-1.5 text-3xl font-extrabold tracking-tight text-atlas-ink">
            {travelData.length}
          </div>
          <div className="text-xs text-atlas-muted">
            16 Europe • 18 Asia, Middle East &amp; Caucasus
          </div>
        </div>

        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-5 shadow-lg">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-atlas-muted">
            <span>Cities &amp; Regions</span>
            <span>📍</span>
          </div>
          <div className="my-1.5 text-3xl font-extrabold tracking-tight text-atlas-ink">
            95+
          </div>
          <div className="text-xs text-atlas-muted">
            Verified via photo &amp; shared album EXIF
          </div>
        </div>

        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-5 shadow-lg">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-atlas-muted">
            <span>Active Travel Span</span>
            <span>🗓️</span>
          </div>
          <div className="my-1.5 text-3xl font-extrabold tracking-tight text-atlas-ink">
            2013–2026
          </div>
          <div className="text-xs text-atlas-muted">
            13+ years • 2026: 4 countries abroad + domestic trips (8 entries)
          </div>
        </div>

        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-5 shadow-lg">
          <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-atlas-muted">
            <span>Ravish &amp; Sowmya Album</span>
            <span>💑</span>
          </div>
          <div className="my-1.5 text-3xl font-extrabold tracking-tight text-atlas-ink">
            {countriesWithPhotos} / {travelData.length}
          </div>
          <div className="text-xs text-atlas-muted">
            {totalPhotos} / {travelData.length * 3} couple memories attached
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-atlas-base">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all"
              style={{
                width: `${Math.round((totalPhotos / (travelData.length * 3)) * 100)}%`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Analytics Grid */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Yearly Chart */}
        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-5 shadow-lg lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-atlas-ink">
                Yearly Footprint (Trip Entries Logged)
              </h2>
              <p className="text-xs text-atlas-muted">
                Click any year bar to filter destinations below
              </p>
            </div>
            {selectedYear && (
              <button
                type="button"
                onClick={() => setSelectedYear(null)}
                className="rounded-lg border border-atlas-borderStrong bg-atlas-elevated px-2.5 py-1 text-xs font-semibold text-atlas-ink hover:border-sky-400"
              >
                Clear Year
              </button>
            )}
          </div>

          <div className="flex h-48 min-w-0 items-end justify-between gap-0.5 border-b border-atlas-border pt-6 sm:gap-2">
            {ALL_YEARS.map((y) => {
              const count = entryCounts[y] || 0;
              const heightPct = Math.max(8, Math.round((count / maxYearCount) * 100));
              const isActive = selectedYear === y;
              return (
                <button
                  key={y}
                  type="button"
                  onClick={() => setSelectedYear(isActive ? null : y)}
                  className="group flex h-full min-w-0 flex-1 flex-col items-center justify-end"
                  title={`${y}: ${count} trip entries`}
                >
                  <span className="mb-1 text-[9px] font-bold text-atlas-muted sm:text-xs">
                    {count}
                  </span>
                  <div
                    className={`w-full max-w-[36px] rounded-t-md transition-all ${
                      isActive
                        ? "bg-gradient-to-b from-emerald-400 to-emerald-600"
                        : "bg-gradient-to-b from-sky-400 to-indigo-500 opacity-90 group-hover:opacity-100"
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span
                    className={`mt-2 text-[9px] font-semibold sm:text-xs ${
                      isActive ? "text-emerald-500 font-bold" : "text-atlas-muted"
                    }`}
                  >
                    {String(y).slice(2)}&apos;
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Regional Distribution */}
        <div className="rounded-2xl border border-atlas-border bg-atlas-card p-5 shadow-lg lg:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-atlas-ink">
                Regional Distribution
              </h2>
              <p className="text-xs text-atlas-muted">
                Click a region to filter &amp; view all countries with flags
              </p>
            </div>
            {selectedRegion && (
              <button
                type="button"
                onClick={() => setSelectedRegion(null)}
                className="rounded-lg border border-atlas-borderStrong bg-atlas-elevated px-2.5 py-1 text-xs font-semibold text-atlas-ink hover:border-sky-400"
              >
                All Regions
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {sortedRegions.map(([reg, count]) => {
              const pct = Math.round((count / travelData.length) * 100);
              const color = REGION_COLORS[reg] || "#38bdf8";
              const isActive = selectedRegion === reg;
              const regCountries = travelData.filter((c) => c.region === reg);

              return (
                <div
                  key={reg}
                  onClick={() => setSelectedRegion(isActive ? null : reg)}
                  className={`cursor-pointer rounded-lg border p-2.5 transition-colors ${
                    isActive
                      ? "border-atlas-borderStrong bg-atlas-elevated"
                      : "border-transparent hover:border-atlas-borderStrong hover:bg-atlas-elevated/60"
                  }`}
                >
                  <div className="mb-1.5 flex flex-wrap justify-between gap-x-2 text-xs font-semibold">
                    <span className="text-atlas-ink">{reg}</span>
                    <span style={{ color }}>
                      {count} countries ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-atlas-base">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: color }}
                    />
                  </div>

                  {isActive && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2.5 rounded-lg border border-atlas-borderStrong bg-atlas-base p-2.5 text-xs"
                    >
                      <div className="mb-1.5 flex justify-between font-bold text-sky-500">
                        <span>Countries in {reg}</span>
                        <span>{regCountries.length}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {regCountries.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => jumpToCountryCard(c.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-atlas-border bg-atlas-card px-2.5 py-0.5 text-xs font-semibold text-atlas-ink hover:border-sky-400 hover:text-sky-500"
                          >
                            <span>{c.flag}</span>
                            <span>{c.country}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="mb-5 flex flex-wrap items-center justify-between gap-3.5 rounded-2xl border border-atlas-border bg-atlas-card p-4">
        <div className="relative min-w-0 w-full max-w-sm flex-1 sm:min-w-[240px]">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-atlas-muted">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search country, city (e.g. Singapore, Chengdu, Bled), or year..."
            className="w-full rounded-lg border border-atlas-borderStrong bg-atlas-base py-2 pl-8 pr-3 text-sm text-atlas-ink placeholder-slate-400 focus:border-sky-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: `All (${travelData.length})` },
              { id: "multi", label: "Multi-Trip Hubs (6)" },
              { id: "photos", label: "Has Couple Photos" },
              { id: "2026", label: "2026 Trips" },
            ] as const
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setQuickFilter(chip.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                quickFilter === chip.id
                  ? "border-sky-500 bg-sky-500/15 text-sky-600 dark:text-sky-400"
                  : "border-atlas-borderStrong bg-atlas-base text-atlas-muted hover:text-atlas-ink"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg border border-atlas-borderStrong bg-atlas-base p-1">
          <button
            type="button"
            onClick={() => setViewMode("cards")}
            className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
              viewMode === "cards"
                ? "bg-atlas-elevated text-atlas-ink"
                : "text-atlas-muted hover:text-atlas-ink"
            }`}
          >
            Country Cards
          </button>
          <button
            type="button"
            onClick={() => setViewMode("timeline")}
            className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
              viewMode === "timeline"
                ? "bg-atlas-elevated text-atlas-ink"
                : "text-atlas-muted hover:text-atlas-ink"
            }`}
          >
            Chronological Timeline
          </button>
        </div>
      </section>

      {/* Active Filter Banner */}
      {activeFiltersList.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-sky-400 bg-sky-500/15 px-4 py-2.5 text-xs sm:text-sm text-atlas-ink">
          <span>
            Showing {filteredData.length} of {travelData.length} countries (
            {activeFiltersList.join(" • ")})
          </span>
          <button
            type="button"
            onClick={resetAllFilters}
            className="rounded-lg border border-atlas-borderStrong bg-atlas-card px-3 py-1 text-xs font-semibold text-atlas-ink hover:border-sky-400"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* VIEW 1: COUNTRY CARDS */}
      {viewMode === "cards" && (
        <main className="mb-9 columns-1 gap-4 sm:columns-2 xl:columns-3">
          {filteredData.length === 0 ? (
            <div className="rounded-2xl border border-atlas-border bg-atlas-card p-10 text-center text-sm text-atlas-muted">
              No destinations match the active filter.
            </div>
          ) : (
            filteredData.map((item: CountryTravel) => {
              const slots = getSlots(item.id);
              const photoCount = slots.filter(Boolean).length;
              const isMulti = item.trips.length > 1;
              const uniquePlaces = Array.from(
                new Set(item.trips.flatMap((t) => t.cities))
              );

              return (
                <article
                  key={item.id}
                  id={`card-${item.id}`}
                  className={`mb-4 flex w-full min-w-0 break-inside-avoid flex-col rounded-2xl border bg-atlas-card p-5 shadow-lg transition-all ${
                    highlightedCountryId === item.id
                      ? "border-sky-400 ring-2 ring-sky-400/40"
                      : "border-atlas-border"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="text-2xl leading-none">{item.flag}</span>
                        <div>
                          <h3 className="text-base font-bold text-atlas-ink">
                            {item.country}
                          </h3>
                          <div className="text-xs text-atlas-muted">
                            {item.region}
                          </div>
                        </div>
                      </div>
                      <div className="ml-auto flex max-w-full flex-col items-end gap-1">
                        <span className="max-w-full whitespace-normal rounded-full bg-sky-500/15 px-2.5 py-0.5 text-right text-[11px] font-bold text-sky-600 dark:text-sky-400">
                          {item.summaryDate}
                        </span>
                        {isMulti && (
                          <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-300">
                            {item.trips.length} Trips
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mb-3.5 space-y-2">
                      {item.trips.map((t) => (
                        <div
                          key={t.id}
                          className="rounded-lg border border-atlas-border/80 bg-atlas-base/60 p-2.5"
                        >
                          <div className="mb-1.5 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            📅 {t.date}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {t.cities.map((c) => (
                              <span
                                key={c}
                                className="rounded-md border border-atlas-borderStrong/50 bg-atlas-elevated px-2 py-0.5 text-xs text-atlas-ink"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}

                      <div className="rounded-lg border border-sky-400/35 bg-atlas-base/60 p-2.5">
                        <div className="mb-1.5 font-mono text-xs font-bold text-sky-600 dark:text-sky-400">
                          📍 All Places Visited ({uniquePlaces.length})
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {uniquePlaces.map((c) => (
                            <span
                              key={c}
                              className="rounded-md border border-atlas-borderStrong/50 bg-atlas-elevated px-2 py-0.5 text-xs text-atlas-ink"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Couple Photo Slots */}
                  <div className="mt-auto border-t border-atlas-border pt-3">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="font-bold text-atlas-muted">
                        💑 Ravish &amp; Sowmya • 3 Memories
                      </span>
                      <span className="font-mono text-atlas-muted">
                        {photoCount}/3
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {slots.map((slot, idx) =>
                        slot && slot.dataUrl ? (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => openLightbox(item.id, idx)}
                            className="relative aspect-[4/3] overflow-hidden rounded-lg border border-atlas-borderStrong bg-atlas-base"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={slot.dataUrl}
                              alt={`${item.country} memory ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                            {slot.caption && (
                              <div className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/90 to-transparent px-1.5 py-0.5 text-left text-[10px] text-white">
                                {slot.caption}
                              </div>
                            )}
                          </button>
                        ) : (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => triggerSlotUpload(item.id, idx)}
                            className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-dashed border-atlas-borderStrong bg-atlas-base/70 p-1 text-[11px] font-semibold text-atlas-muted hover:border-sky-400 hover:text-sky-500"
                          >
                            <span>+</span>
                            <span>Memory #{idx + 1}</span>
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </main>
      )}

      {/* VIEW 2: CHRONOLOGICAL TIMELINE */}
      {viewMode === "timeline" && (
        <section className="mb-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-atlas-border bg-atlas-card p-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-bold uppercase tracking-wider text-atlas-muted">
                Jump to Year:
              </span>
              {JUMP_KEYS.map((k) => (
                <button
                  key={String(k)}
                  type="button"
                  onClick={() => {
                    const sec = document.getElementById(`year-sec-${k}`);
                    sec?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="rounded-md border border-atlas-border bg-atlas-base px-2.5 py-1 font-mono text-xs font-bold text-atlas-muted hover:border-sky-400 hover:text-sky-500"
                >
                  {k === "EARLIER" ? "Earlier" : k}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {hiddenTimelineIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    persistHidden([]);
                    showToast("Restored all timeline entries");
                  }}
                  className="rounded-lg border border-atlas-borderStrong bg-atlas-elevated px-3 py-1.5 text-xs font-semibold text-atlas-ink hover:border-sky-400"
                >
                  Restore Hidden ({hiddenTimelineIds.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setCustomizeTimelineMode((v) => !v)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                  customizeTimelineMode
                    ? "border-sky-400 bg-sky-500/15 text-sky-500"
                    : "border-atlas-borderStrong bg-atlas-base text-atlas-ink hover:border-sky-400"
                }`}
              >
                {customizeTimelineMode
                  ? "✓ Done Customizing"
                  : "✎ Customize Trips"}
              </button>
            </div>
          </div>

          {orderedTimelineKeys.length === 0 ? (
            <div className="rounded-2xl border border-atlas-border bg-atlas-card p-10 text-center text-sm text-atlas-muted">
              No timeline entries match the active filter.
            </div>
          ) : (
            orderedTimelineKeys.map((key) => {
              const list = timelineByBucket[key] || [];
              const title =
                key === "EARLIER" ? "Earlier Trips (Pre-2026)" : key;
              const subtitle =
                key === "2026"
                  ? "4 countries abroad + domestic India trips"
                  : key === "EARLIER"
                  ? "Historical entries without a specific year tag on file"
                  : "";
              const badge =
                key === "2026"
                  ? "8 entries logged"
                  : `${list.length} ${list.length === 1 ? "entry" : "entries"}`;

              return (
                <div
                  key={key}
                  id={`year-sec-${key}`}
                  className="scroll-mt-20 rounded-2xl border border-atlas-border bg-atlas-card p-6 shadow-lg"
                >
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-atlas-border pb-3">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="text-xl font-extrabold text-sky-500">
                        {title}
                      </span>
                      {subtitle && (
                        <span className="text-xs text-atlas-muted">
                          {subtitle}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-atlas-muted">
                      {badge}
                    </span>
                  </div>

                  <div className="relative space-y-3.5 pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-sky-400 before:via-emerald-400 before:to-atlas-borderStrong">
                    {list.map((e) => {
                      const scopeLabel =
                        e.scope === "dom"
                          ? "Domestic"
                          : e.scope === "hist"
                          ? "Earlier"
                          : "International";
                      const scopeClass =
                        e.scope === "dom"
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : e.scope === "hist"
                          ? "bg-amber-400/15 text-amber-600 dark:text-amber-300"
                          : "bg-sky-500/15 text-sky-600 dark:text-sky-400";

                      return (
                        <div
                          key={e.tripId}
                          className={`relative grid grid-cols-1 gap-3 rounded-xl border border-atlas-border bg-atlas-base p-4 md:grid-cols-[190px_1fr] ${
                            e.isHidden ? "border-dashed opacity-50" : ""
                          }`}
                        >
                          <span
                            className={`absolute -left-[22px] top-5 h-3 w-3 rounded-full border-2 bg-atlas-card ${
                              e.scope === "intl"
                                ? "border-sky-400"
                                : "border-emerald-400"
                            }`}
                          />

                          <div className="flex flex-col gap-1.5">
                            <div className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              {e.date}
                            </div>
                            <span
                              className={`w-fit rounded px-2 py-0.5 text-[11px] font-bold ${scopeClass}`}
                            >
                              {scopeLabel}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="text-lg">{e.flag}</span>
                                <span className="font-bold text-atlas-ink">
                                  {e.country}
                                </span>
                                <span className="text-xs text-atlas-muted">
                                  • {e.region}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => jumpToCountryCard(e.countryId)}
                                  className="rounded-md border border-atlas-borderStrong px-2.5 py-1 text-xs font-semibold text-atlas-muted hover:border-sky-400 hover:text-sky-500"
                                >
                                  View Card →
                                </button>
                                {customizeTimelineMode && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const next = hiddenTimelineIds.includes(
                                        e.tripId
                                      )
                                        ? hiddenTimelineIds.filter(
                                            (id) => id !== e.tripId
                                          )
                                        : [...hiddenTimelineIds, e.tripId];
                                      persistHidden(next);
                                    }}
                                    className="rounded-md border border-rose-400/40 px-2 py-1 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
                                  >
                                    {e.isHidden ? "Unhide" : "Hide"}
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                              {e.cities.map((c) => (
                                <span
                                  key={c}
                                  className="rounded-md border border-atlas-borderStrong/50 bg-atlas-elevated px-2 py-0.5 text-xs text-atlas-ink"
                                >
                                  {c}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </section>
      )}

      {/* Countries, Dates & Places Visited */}
      <section className="rounded-2xl border border-atlas-border bg-atlas-card p-6 shadow-lg">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-atlas-ink">
              Countries, Dates & Places Visited
            </h2>
            <p className="text-xs text-atlas-muted">
              Comprehensive chronological reference of countries, dates, and cities
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopySummary}
            className="rounded-lg border border-atlas-borderStrong bg-atlas-elevated px-3 py-1.5 text-xs font-semibold text-atlas-ink hover:border-sky-400"
          >
            Copy Master List
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-atlas-border bg-atlas-base/60 text-xs uppercase tracking-wider text-atlas-muted">
                <th className="w-11 p-3">#</th>
                <th className="w-48 p-3">Country</th>
                <th className="w-40 p-3">Region</th>
                <th className="w-60 p-3">Visit Dates</th>
                <th className="p-3">Cities &amp; Regions Visited</th>
              </tr>
            </thead>
            <tbody>
              {travelData.map((item, idx) => {
                const dates = item.trips.map((t) => t.date).join(" • ");
                const cities = Array.from(
                  new Set(item.trips.flatMap((t) => t.cities))
                ).join(", ");
                return (
                  <tr
                    key={item.id}
                    className="border-b border-atlas-border/70 align-top hover:bg-atlas-hover/40"
                  >
                    <td className="p-3 font-mono text-xs text-atlas-muted">
                      {idx + 1}
                    </td>
                    <td className="p-3 font-bold text-atlas-ink">
                      {item.flag} {item.country}
                    </td>
                    <td className="p-3 text-atlas-muted">{item.region}</td>
                    <td className="p-3 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      {dates}
                    </td>
                    <td className="p-3 text-atlas-muted">{cities}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* March Birthday Getaway Ideas */}
      <section className="mt-8 rounded-2xl border border-atlas-borderStrong bg-gradient-to-br from-atlas-card to-atlas-surface p-6 shadow-xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-atlas-border pb-4">
          <div>
            <h2 className="text-lg font-bold text-atlas-ink">
              🎂 March Birthday Getaway Ideas (1-Week Trips from Bengaluru)
            </h2>
            <p className="mt-0.5 text-xs text-atlas-muted">
              3 fresh destinations (#35 on your map) chosen for mid-March weather,
              easy 7-day pacing, and convenient BLR flights
            </p>
          </div>
          <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-300">
            ✨ Country #35 Candidates • 7 Days
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {birthdayRecommendations.map((rec) => (
            <article
              key={rec.destination}
              className="flex flex-col justify-between gap-3.5 rounded-xl border border-atlas-border bg-atlas-base p-4 hover:border-sky-400"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-bold text-atlas-ink">
                    {rec.flag} {rec.destination}
                  </h3>
                  <span className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    {rec.tag}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-atlas-muted">
                  {rec.why}
                </p>
              </div>

              <div className="rounded-lg border border-atlas-border bg-atlas-card p-3 text-xs">
                <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-sky-500">
                  ✈️ {rec.flightRoute}
                </div>
                <p className="font-semibold text-atlas-ink">
                  {rec.flightHeadline}
                </p>
                <p className="mt-0.5 text-[11px] text-atlas-muted">
                  {rec.flightDetails}
                </p>
              </div>

              <ul className="space-y-1.5 text-xs text-atlas-muted">
                {rec.itinerary.map((step) => (
                  <li
                    key={step.day}
                    className="border-l-2 border-atlas-borderStrong pl-2.5"
                  >
                    <strong className="font-mono text-atlas-ink">
                      {step.day}
                    </strong>{" "}
                    {step.plan}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Hidden File Input */}
      <input
        ref={slotFileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Lightbox Modal */}
      {lightbox && lightboxCountry && lightboxPhoto && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-atlas-borderStrong bg-atlas-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-atlas-border px-4 py-3">
              <strong className="text-sm text-atlas-ink">
                {lightboxCountry.flag} {lightboxCountry.country} • Memory #
                {lightbox.slotIndex + 1}
              </strong>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="rounded-lg border border-atlas-borderStrong px-2.5 py-1 text-xs font-semibold text-atlas-ink hover:border-sky-400"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex max-h-[55vh] items-center justify-center bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxPhoto.dataUrl}
                alt="Couple travel memory"
                className="max-h-[55vh] max-w-full object-contain"
              />
            </div>

            <div className="p-4">
              <input
                type="text"
                value={modalCaption}
                onChange={(e) => setModalCaption(e.target.value)}
                placeholder="Add memory note or city..."
                className="mb-3 w-full rounded-lg border border-atlas-borderStrong bg-atlas-base px-3 py-2 text-sm text-atlas-ink focus:border-sky-400 focus:outline-none"
              />

              <div className="flex flex-wrap justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx = (lightbox.slotIndex + 2) % 3;
                      if (getSlots(lightbox.countryId)[prevIdx]) {
                        openLightbox(lightbox.countryId, prevIdx);
                      }
                    }}
                    className="rounded-lg border border-atlas-borderStrong px-3 py-1.5 text-xs font-semibold text-atlas-ink"
                  >
                    ◀ Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (lightbox.slotIndex + 1) % 3;
                      if (getSlots(lightbox.countryId)[nextIdx]) {
                        openLightbox(lightbox.countryId, nextIdx);
                      }
                    }}
                    className="rounded-lg border border-atlas-borderStrong px-3 py-1.5 text-xs font-semibold text-atlas-ink"
                  >
                    Next ▶
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      triggerSlotUpload(lightbox.countryId, lightbox.slotIndex)
                    }
                    className="rounded-lg border border-atlas-borderStrong px-3 py-1.5 text-xs font-semibold text-atlas-ink"
                  >
                    🔄 Replace Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...getSlots(lightbox.countryId)];
                      updated[lightbox.slotIndex] = null;
                      persistPhotos({
                        ...couplePhotos,
                        [lightbox.countryId]: updated,
                      });
                      setLightbox(null);
                      showToast("Photo removed");
                    }}
                    className="rounded-lg border border-rose-400/50 px-3 py-1.5 text-xs font-semibold text-rose-500"
                  >
                    🗑 Remove
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = [...getSlots(lightbox.countryId)];
                      const current = updated[lightbox.slotIndex];
                      if (current) {
                        updated[lightbox.slotIndex] = {
                          ...current,
                          caption: modalCaption.trim(),
                        };
                        persistPhotos({
                          ...couplePhotos,
                          [lightbox.countryId]: updated,
                        });
                        showToast("Note saved");
                      }
                    }}
                    className="rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-sky-400 bg-atlas-elevated px-4 py-2.5 text-xs font-semibold text-atlas-ink shadow-xl">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
