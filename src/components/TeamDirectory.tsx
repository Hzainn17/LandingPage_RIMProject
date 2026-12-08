import { TEAM_MEMBERS } from "../data/aboutData";

export default function TeamDirectory() {
  return (
    <div className="mt-12 border-t border-hairline pt-8 lg:mt-14 lg:pt-10">
      {/* Sub-header & Total Team Count (2 Pimpinan + 7 Karyawan = 9) */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h3 className="text-2xl leading-tight font-light tracking-[-0.024em] text-ink sm:text-[26px]">
            Tim inti &amp; spesialis studio
          </h3>
          <p className="mt-1 max-w-[620px] text-[13.5px] leading-[21px] text-ink-muted">
            Tujuh spesialis penuh waktu yang berkolaborasi langsung dengan
            pimpinan studio di tiap tahapan mulai dari perancangan teknis,
            administrasi, hingga kontrol lapangan.
          </p>
        </div>
      </div>

      {/* 7 Team Member Cards: 4 Top + 3 Centered Bottom (Opsi 3) */}
      <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-8">
        {TEAM_MEMBERS.map((member) => (
          <article
            key={member.id}
            className="group w-full select-none sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <div className="relative aspect-[274/332] w-full overflow-hidden rounded-t-[10px]">
              <div
                className="relative h-full w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(180deg, #EDF3F6 0%, #BBD3DC 28%, #3F6F80 64%, #285261 100%)",
                  clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 20px), 0 100%)",
                }}
              >
                {/* Architectural Diagonal Light Ray */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 274 332"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <polygon
                    points="140,0 276,0 276,240"
                    fill="rgba(255,255,255,0.20)"
                  />
                </svg>

                {/* Top-Left Poster Metadata */}
                <div className="relative z-20 pt-3.5 pl-4">
                  <p className="text-[11px] font-bold tracking-[0.09em] text-ink">
                    {member.badge}
                  </p>
                  <p className="mt-1 text-[11px] leading-[15px] text-[#4A5250]">
                    {member.tag}
                  </p>
                </div>

                {member.isPlaceholder ? (
                  <div className="relative z-10 flex h-[74%] flex-col items-center justify-center px-4 pt-2 text-center">
                    <div className="flex h-[84px] w-[84px] items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-xs">
                      <span className="text-[22px] font-light text-white tabular-nums">
                        {member.slotNumber}
                      </span>
                    </div>
                    <p className="mt-4 text-xs text-white/90">
                      Potret tim menyusul
                    </p>
                  </div>
                ) : (
                  <>
                    <img
                      src={member.cutoutSrc}
                      alt={`${member.name} — Tim CV RIM PROJECTS`}
                      width={member.width}
                      height={member.height}
                      loading="lazy"
                      decoding="async"
                      className={`pointer-events-none absolute z-10 origin-bottom object-contain object-bottom grayscale contrast-[1.12] brightness-[1.02] transition-all duration-500 ease-out group-hover:scale-[1.035] group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 [@media(hover:none)]:grayscale-0 [@media(hover:none)]:contrast-100 [@media(hover:none)]:brightness-100 ${member.portraitPositionClass ?? ""}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[84px] transition-opacity duration-500 group-hover:opacity-75"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(40,82,97,0) 0%, rgba(40,82,97,0.78) 78%, rgba(40,82,97,0.95) 100%)",
                      }}
                    />
                  </>
                )}
              </div>
            </div>

            <div className="pt-2">
              <h4
                className={`text-[17px] font-bold tracking-[-0.012em] transition-colors duration-300 ${member.isPlaceholder
                  ? "text-ink-muted"
                  : "text-ink group-hover:text-hero-deep"
                  }`}
              >
                {member.name}
              </h4>
              <p className="mt-0.5 text-[12.5px] text-ink-muted">
                {member.role}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
