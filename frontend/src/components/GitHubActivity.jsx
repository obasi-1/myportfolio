import { useState, useEffect, useMemo } from 'react';

const GITHUB_USERNAME = 'obasi-1';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const LEVEL_CLASSES = [
  'bg-gray-100 dark:bg-[#161b22]',
  'bg-blue-200 dark:bg-[#172554]',
  'bg-blue-400 dark:bg-[#1d4ed8]',
  'bg-blue-500 dark:bg-[#3b82f6]',
  'bg-blue-700 dark:bg-[#93c5fd]'
];

const CELL_SIZE = 13;
const CELL_GAP = 4;
const COL_PITCH = CELL_SIZE + CELL_GAP;

const formatDate = (dateStr) => {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  });
};

const GitHubActivity = () => {
  const [data, setData] = useState(null);
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(String(new Date().getFullYear()));
  const [hoveredDay, setHoveredDay] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchContributions = async () => {
      try {
        setLoading(true);
        const currentYear = String(new Date().getFullYear());

        const [allRes, currentRes] = await Promise.all([
          fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`, {
            cache: 'no-store'
          }),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=${currentYear}`,
            { cache: 'no-store' }
          ).catch(() => null)
        ]);

        if (!allRes.ok) throw new Error('Failed to load GitHub activity');
        const json = await allRes.json();

        // Merge fresher current-year data if the ?y= endpoint has newer entries
        if (currentRes && currentRes.ok) {
          try {
            const currentJson = await currentRes.json();
            const byDate = new Map((json.contributions || []).map((d) => [d.date, d]));

            (currentJson.contributions || []).forEach((d) => {
              const existing = byDate.get(d.date);
              if (
                !existing ||
                d.count > existing.count ||
                (d.count === existing.count && (d.level || 0) > (existing.level || 0))
              ) {
                byDate.set(d.date, d);
              }
            });

            json.contributions = Array.from(byDate.values());
            json.total = {
              ...json.total,
              [currentYear]: Math.max(
                json.total?.[currentYear] ?? 0,
                currentJson.total?.[currentYear] ?? 0
              )
            };
          } catch {
            // Keep base response if the optional current-year payload fails to parse
          }
        }

        if (!isMounted) return;

        const availableYears = Object.keys(json.total || {})
          .filter((y) => /^\d{4}$/.test(y))
          .sort((a, b) => Number(b) - Number(a))
          .slice(0, 5);

        setData(json);
        setYears(availableYears);
        if (availableYears.length > 0) {
          setSelectedYear(availableYears[0]);
        }
        setError(false);
      } catch {
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchContributions();
    return () => {
      isMounted = false;
    };
  }, []);

  const { weeks, monthLabels, yearTotal } = useMemo(() => {
    if (!data || !selectedYear) {
      return { weeks: [], monthLabels: [], yearTotal: 0 };
    }

    const yearDays = (data.contributions || [])
      .filter((day) => day.date.startsWith(`${selectedYear}-`))
      .sort((a, b) => a.date.localeCompare(b.date));

    if (yearDays.length === 0) {
      return { weeks: [], monthLabels: [], yearTotal: data.total?.[selectedYear] || 0 };
    }

    const builtWeeks = [];
    const firstDayOfWeek = new Date(`${yearDays[0].date}T00:00:00Z`).getUTCDay();
    let currentWeek = Array(firstDayOfWeek).fill(null);

    for (const day of yearDays) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        builtWeeks.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      builtWeeks.push(currentWeek);
    }

    const labels = [];
    let lastMonth = -1;
    let lastLabelCol = -4;

    builtWeeks.forEach((week, colIndex) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;

      const month = Number(firstValid.date.slice(5, 7)) - 1;
      if (month !== lastMonth) {
        if (colIndex - lastLabelCol >= 3) {
          labels.push({ label: MONTHS[month], colIndex });
          lastLabelCol = colIndex;
        }
        lastMonth = month;
      }
    });

    const computedTotal = yearDays.reduce((sum, d) => sum + d.count, 0);

    return {
      weeks: builtWeeks,
      monthLabels: labels,
      yearTotal: Math.max(data.total?.[selectedYear] ?? 0, computedTotal)
    };
  }, [data, selectedYear]);

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 mt-20 md:mt-24 pt-16 md:pt-20 border-t border-gray-200 dark:border-gray-800">
      {/* Header */}
      <div className="mb-8">
        <span className="block text-blue-600 dark:text-blue-500 font-bold tracking-widest uppercase text-xs mb-3">
          GITHUB ACTIVITY
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-3">
          Contribution history
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base max-w-2xl">
          Public commits, pull requests, issues and code reviews across my own repositories and open source work.
        </p>
      </div>

      {/* Controls + Grid */}
      <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
        {/* Year Tabs & Yearly Total */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            {(loading ? [String(new Date().getFullYear())] : years).map((year) => {
              const isActive = year === selectedYear;
              return (
                <button
                  key={year}
                  onClick={() => {
                    setSelectedYear(year);
                    setHoveredDay(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-[#161b22]'
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>

          {!loading && !error && (
            <p className="text-sm font-mono text-gray-600 dark:text-gray-400">
              {yearTotal.toLocaleString()} in {selectedYear}
            </p>
          )}
        </div>

        {/* Heatmap */}
        {loading ? (
          <div className="h-[156px] w-full rounded-xl bg-gray-100 dark:bg-[#111] animate-pulse" />
        ) : error ? (
          <div className="py-10 text-sm text-gray-500 dark:text-gray-400">
            Couldn&apos;t load live GitHub activity right now.{' '}
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-4"
            >
              View directly on GitHub &rarr;
            </a>
          </div>
        ) : (
          <div className="overflow-x-auto pb-2">
            <div className="inline-block min-w-max">
              {/* Month Labels */}
              <div className="flex items-end mb-2">
                <div className="w-9 shrink-0" />
                <div
                  className="relative h-4"
                  style={{ width: `${weeks.length * COL_PITCH - CELL_GAP}px` }}
                >
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.label}-${m.colIndex}`}
                      style={{ left: `${m.colIndex * COL_PITCH}px` }}
                      className="absolute top-0 text-[11px] text-gray-500 dark:text-gray-400 select-none"
                    >
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Day Labels + Week Columns */}
              <div className="flex">
                <div className="w-9 shrink-0 flex flex-col gap-[4px] text-[11px] text-gray-500 dark:text-gray-400 select-none pr-2">
                  <span className="h-[13px] leading-[13px]" />
                  <span className="h-[13px] leading-[13px]">Mon</span>
                  <span className="h-[13px] leading-[13px]" />
                  <span className="h-[13px] leading-[13px]">Wed</span>
                  <span className="h-[13px] leading-[13px]" />
                  <span className="h-[13px] leading-[13px]">Fri</span>
                  <span className="h-[13px] leading-[13px]" />
                </div>

                <div className="flex gap-[4px]">
                  {weeks.map((week, weekIdx) => (
                    <div key={weekIdx} className="flex flex-col gap-[4px]">
                      {week.map((day, dayIdx) => {
                        if (!day) {
                          return <div key={dayIdx} className="w-[13px] h-[13px]" />;
                        }

                        const level =
                          day.count > 0 ? Math.max(1, Math.min(day.level || 1, 4)) : 0;
                        return (
                          <div
                            key={day.date}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`}
                            className={`w-[13px] h-[13px] rounded-[3px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-blue-400 cursor-pointer ${LEVEL_CLASSES[level]}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer Row: Handle, Hover Readout, and Legend */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4 text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center gap-4">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              @{GITHUB_USERNAME}
            </a>
            {hoveredDay && (
              <span className="hidden sm:inline text-gray-700 dark:text-gray-300 font-medium">
                {hoveredDay.count} contribution{hoveredDay.count === 1 ? '' : 's'} on{' '}
                {formatDate(hoveredDay.date)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span>Less</span>
            {LEVEL_CLASSES.map((cls, idx) => (
              <span key={idx} className={`w-[11px] h-[11px] rounded-[2px] ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubActivity;