import React from "react";

const SEMESTER_RECORDS = [
  { semester: "Semester 1", value: "8.41", suffix: "SGPA", inProgress: false },
  { semester: "Semester 2", value: "9.55", suffix: "SGPA", inProgress: false },
  { semester: "Semester 3", value: "9.54", suffix: "SGPA", inProgress: false },
  { semester: "Semester 4", value: "In Progress", suffix: "Ongoing", inProgress: true },
];

export function HonorsSection() {
  return (
    <section className="bg-[#FAFAFA] py-8 sm:py-11">
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Header */}
        <header className="flex flex-col justify-between gap-2 border-b border-[#E5E5E5] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#71717A]">
              RECOGNITION &amp; RECORD
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">
              Honors &amp; Achievements
            </h1>
          </div>
          <p className="text-xs font-medium text-[#52525B] sm:text-right sm:text-sm">
            B.Sc. Artificial Intelligence &amp; Machine Learning — Pillai University
          </p>
        </header>

        <div className="mt-6 space-y-6">
          {/* 1. Academic Performance (Full Width) */}
          <div>
            <p className="mb-2.5 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#71717A]">
              01 · ACADEMIC PERFORMANCE
            </p>
            <div className="grid grid-cols-2 divide-y divide-[#E5E5E5] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {SEMESTER_RECORDS.map((item) => (
                <div
                  key={item.semester}
                  className={`px-5 py-4 sm:px-6 ${
                    item.inProgress ? "bg-[#F4F4F5]/70" : "bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#52525B]">
                      {item.semester}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                      {item.suffix}
                    </span>
                  </div>
                  <p
                    className={`mt-2 tracking-tight ${
                      item.inProgress
                        ? "text-lg font-medium text-[#52525B] sm:text-xl"
                        : "text-3xl font-bold text-[#111111] sm:text-[34px]"
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Major Achievement — Smart India Hackathon (Full Width, Light Editorial) */}
          <div>
            <p className="mb-2.5 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#71717A]">
              02 · MAJOR ACHIEVEMENT
            </p>
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E5E5E5] bg-white px-6 py-6 shadow-[0_2px_10px_rgba(0,0,0,0.025)] sm:flex-row sm:items-center sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
                <div className="shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111111] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#111111]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                    Winner
                  </span>
                  <p className="mt-1.5 text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
                    1st Place
                  </p>
                </div>

                <div className="hidden h-12 w-px bg-[#E5E5E5] sm:block" />

                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#52525B]">
                    Smart India Hackathon – Internal Round
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
                    Smart India Hackathon — Internal Hackathon
                  </h2>
                </div>
              </div>

              <div className="shrink-0 sm:text-right">
                <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                  Problem Statement IDs
                </span>
                <div className="mt-1.5 flex items-center gap-2 sm:justify-end">
                  <span className="rounded-lg border border-[#D4D4D8] bg-[#FAFAFA] px-3 py-1 font-mono-tech text-xs font-semibold text-[#111111]">
                    SIH26050
                  </span>
                  <span className="rounded-lg border border-[#D4D4D8] bg-[#FAFAFA] px-3 py-1 font-mono-tech text-xs font-semibold text-[#111111]">
                    SIH26065
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Competitive Experience & Leadership (Full-Width Two-Column) */}
          <div className="grid grid-cols-1 gap-6 border-y border-[#E5E5E5] py-6 md:grid-cols-12 md:gap-10">
            <div className="flex items-start gap-5 md:col-span-5 md:border-r md:border-[#E5E5E5] md:pr-8">
              <span className="text-5xl font-bold leading-none tracking-tight text-[#111111]">
                05
              </span>
              <div className="min-w-0">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                  COMPETITIVE EXPERIENCE
                </p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#111111]">
                  Hackathons Participated
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                  Built and iterated on technical prototypes and problem-solving
                  under tight delivery constraints.
                </p>
              </div>
            </div>

            <div className="md:col-span-7 md:pl-2">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                LEADERSHIP
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#111111]">
                Led Hackathon Teams
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#52525B]">
                Coordinated team alignment, technical planning, task
                distribution, and end-to-end prototype development across
                competitive builds.
              </p>
            </div>
          </div>

          {/* 4. Research Recognition + Committee & Campus Involvement (Side-by-Side) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Research Recognition */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E5E5E5] bg-white p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#71717A]">
                    04 · RESEARCH RECOGNITION
                  </span>
                  <span className="rounded-full border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#111111]">
                    Rotary Club
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#111111]">
                  Research Winner &amp; Presenter — Rotary Club
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  Recognized as a research winner and presented research work at
                  the event.
                </p>
              </div>
            </div>

            {/* Committee & Campus Involvement */}
            <div className="lg:col-span-7">
              <p className="mb-2.5 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#71717A]">
                05 · COMMITTEE &amp; CAMPUS INVOLVEMENT
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5E5E5] bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-medium text-[#71717A]">
                      01
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#52525B]">
                      Role: Graphic Designer
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold tracking-tight text-[#111111]">
                    Mathematics and Statistics Association
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                    Visual design and creative contributions to association
                    initiatives.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E5E5E5] bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-medium text-[#71717A]">
                      02
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#52525B]">
                      Role: Event Coverage
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-semibold tracking-tight text-[#111111]">
                    Magazine Team
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">
                    Event coverage, documentation, and editorial contributions
                    to campus initiatives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
