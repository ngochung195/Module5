"use client";

import { useMemo, useState } from "react";
import type { GhibliCharacter } from "@/lib/ghibli";

interface CharacterDirectoryProps {
  people: GhibliCharacter[];
}

type ViewMode = "table" | "grid";

const COLOR_MAP: Record<string, string> = {
  black: "#1f2937",
  brown: "#784421",
  "dark brown": "#4a2c18",
  "light brown": "#a67b5b",
  green: "#2f855a",
  emerald: "#10b981",
  blue: "#2563eb",
  "dark blue": "#1e3a8a",
  cyan: "#06b6d4",
  grey: "#6b7280",
  gray: "#6b7280",
  "light gray": "#9ca3af",
  white: "#f8fafc",
  red: "#dc2626",
  "reddish brown": "#8b3a2b",
  orange: "#ea580c",
  yellow: "#eab308",
  blonde: "#facc15",
  peach: "#fda4af",
  pink: "#ec4899",
  purple: "#7c3aed",
  hazel: "#8e7618",
  gold: "#d97706",
  silver: "#cbd5e1",
  bald: "#e2e8f0",
  beige: "#d6c7a9",
};

function getColorHex(value: string): string | null {
  const normalized = value.trim().toLowerCase();
  if (!normalized || normalized === "na" || normalized === "n/a" || normalized === "none") {
    return null;
  }
  if (COLOR_MAP[normalized]) {
    return COLOR_MAP[normalized];
  }
  for (const [key, hex] of Object.entries(COLOR_MAP)) {
    if (normalized.includes(key)) {
      return hex;
    }
  }
  return null;
}

function formatValue(value: string): string {
  const trimmed = value?.trim();
  if (!trimmed || trimmed.toLowerCase() === "na") {
    return "Chưa rõ";
  }
  return trimmed;
}

function getGenderStyle(gender: string): { label: string; className: string } {
  const normalized = gender.trim().toLowerCase();
  if (normalized === "female") {
    return {
      label: "Female",
      className:
        "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200",
    };
  }
  if (normalized === "male") {
    return {
      label: "Male",
      className:
        "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200",
    };
  }
  return {
    label: formatValue(gender),
    className:
      "bg-stone-100 text-stone-600 ring-1 ring-inset ring-stone-200",
  };
}

function ColorBadge({ value }: { value: string }) {
  const display = formatValue(value);
  const hex = getColorHex(value);

  return (
    <span className="inline-flex items-center gap-2 text-sm text-stone-700">
      {hex ? (
        <span
          className="h-3 w-3 shrink-0 rounded-full border border-stone-300 shadow-xs"
          style={{ backgroundColor: hex }}
          aria-hidden="true"
        />
      ) : (
        <span
          className="h-3 w-3 shrink-0 rounded-full border border-dashed border-stone-300 bg-stone-100"
          aria-hidden="true"
        />
      )}
      <span className={display === "Chưa rõ" ? "text-stone-400 italic" : ""}>
        {display}
      </span>
    </span>
  );
}

export default function CharacterDirectory({ people }: CharacterDirectoryProps) {
  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("table");

  const filteredPeople = useMemo(() => {
    const query = search.trim().toLowerCase();
    return people.filter((person) => {
      const matchesGender =
        genderFilter === "all"
          ? true
          : genderFilter === "other"
            ? person.gender.toLowerCase() !== "male" &&
              person.gender.toLowerCase() !== "female"
            : person.gender.toLowerCase() === genderFilter;

      if (!matchesGender) return false;
      if (!query) return true;

      return (
        person.name.toLowerCase().includes(query) ||
        person.eye_color.toLowerCase().includes(query) ||
        person.hair_color.toLowerCase().includes(query) ||
        person.age.toLowerCase().includes(query)
      );
    });
  }, [people, search, genderFilter]);

  return (
    <section aria-label="Danh sách nhân vật" className="space-y-5">
      {/* Toolbar: Search, Filter & View Switcher */}
      <div className="flex flex-col gap-3 rounded-2xl border border-emerald-900/10 bg-white/90 p-4 shadow-xs backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm theo tên, màu mắt, màu tóc..."
              aria-label="Tìm kiếm nhân vật"
              className="w-full rounded-xl border border-stone-200 bg-stone-50/70 py-2 pr-3 pl-9 text-sm text-stone-800 placeholder:text-stone-400 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
            <svg
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.65 5.65a7.5 7.5 0 0 0 11 11Z"
              />
            </svg>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Lọc theo giới tính">
            {[
              { id: "all", label: "Tất cả" },
              { id: "female", label: "Nữ (Female)" },
              { id: "male", label: "Nam (Male)" },
              { id: "other", label: "Khác" },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setGenderFilter(option.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  genderFilter === option.id
                    ? "bg-emerald-700 text-white shadow-xs"
                    : "bg-stone-100 text-stone-600 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs font-medium text-stone-500">
            Hiển thị <strong className="text-emerald-800">{filteredPeople.length}</strong> /{" "}
            {people.length} nhân vật
          </span>

          <div className="inline-flex rounded-xl border border-stone-200 bg-stone-100/80 p-1">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                viewMode === "table"
                  ? "bg-white text-emerald-900 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Bảng
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                viewMode === "grid"
                  ? "bg-white text-emerald-900 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Thẻ
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredPeople.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white/80 px-6 py-14 text-center">
          <p className="text-base font-medium text-stone-700">
            Không tìm thấy nhân vật phù hợp.
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc giới tính.
          </p>
        </div>
      ) : viewMode === "table" ? (
        /* Table View */
        <div className="overflow-hidden rounded-2xl border border-emerald-900/15 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-emerald-900/15 bg-emerald-900 text-xs font-semibold tracking-wider text-emerald-50 uppercase">
                  <th scope="col" className="w-14 px-4 py-3.5 text-center">
                    #
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Tên (Name)
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Giới tính (Gender)
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Tuổi (Age)
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Màu mắt (Eye Color)
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Màu tóc (Hair Color)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200/80 text-sm">
                {filteredPeople.map((person, index) => {
                  const gender = getGenderStyle(person.gender);
                  const ageText = formatValue(person.age);

                  return (
                    <tr
                      key={person.id}
                      className="transition-colors duration-150 odd:bg-white even:bg-stone-50/50 hover:bg-emerald-50/70"
                    >
                      <td className="px-4 py-3.5 text-center font-mono text-xs text-stone-400">
                        {index + 1}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-stone-900">
                        {person.name}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${gender.className}`}
                        >
                          {gender.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-stone-700">
                        <span
                          className={
                            ageText === "Chưa rõ" ? "text-stone-400 italic" : ""
                          }
                        >
                          {ageText}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <ColorBadge value={person.eye_color} />
                      </td>
                      <td className="px-5 py-3.5">
                        <ColorBadge value={person.hair_color} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid Cards View */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPeople.map((person) => {
            const gender = getGenderStyle(person.gender);
            const ageText = formatValue(person.age);

            return (
              <article
                key={person.id}
                className="group rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-emerald-600/30 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold text-stone-900 group-hover:text-emerald-800">
                    {person.name}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${gender.className}`}
                  >
                    {gender.label}
                  </span>
                </div>

                <dl className="mt-4 space-y-2.5 border-t border-stone-100 pt-4 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-500">Tuổi</dt>
                    <dd
                      className={
                        ageText === "Chưa rõ"
                          ? "text-stone-400 italic"
                          : "font-medium text-stone-800"
                      }
                    >
                      {ageText}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-500">Màu mắt</dt>
                    <dd>
                      <ColorBadge value={person.eye_color} />
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-stone-500">Màu tóc</dt>
                    <dd>
                      <ColorBadge value={person.hair_color} />
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
