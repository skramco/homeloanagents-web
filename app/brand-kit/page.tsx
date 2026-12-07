import type { Metadata } from "next";
import { CopyUrl } from "@/components/brand/CopyUrl";
import {
  AVATAR_SIZES,
  BRAND_SITE_ORIGIN,
  COLOR_GROUPS,
  FONTS,
  ICON_FILES,
  LOGO_FAMILIES,
  avatarPngPath,
  logoPngPath,
  logoSvgPath,
} from "@/lib/brandKit";
import "./brand-kit.css";

/* Unlisted: not linked anywhere, not in the sitemap, and kept out of search results. */
export const metadata: Metadata = {
  title: "Brand kit",
  description: "HomeLoanAgents logos, icons, colors and fonts.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

const abs = (p: string) => `${BRAND_SITE_ORIGIN}${p}`;

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`;
}

function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

export default function BrandKitPage() {
  return (
    <article className="bk-page">
      <div className="wrap">
        <header className="bk-head">
          <p className="bk-eyebrow">Unlisted page</p>
          <h1>HomeLoanAgents brand kit</h1>
          <p className="bk-lead">
            Every logo, icon, color and font, with a direct link you can paste anywhere. SVG is the master format; use
            PNG where a site or tool won&apos;t take SVG. Copy always copies the full https:// link. Use the color logos on light backgrounds and the reversed or
            white versions on dark or emerald backgrounds.
          </p>
          <nav className="bk-toc" aria-label="On this page">
            {LOGO_FAMILIES.map((f) => (
              <a key={f.kind} href={`#${f.kind}`}>
                {f.title}
              </a>
            ))}
            <a href="#avatar">Social avatar</a>
            <a href="#favicon">Favicon &amp; app icons</a>
            <a href="#colors">Colors</a>
            <a href="#fonts">Fonts</a>
          </nav>
        </header>

        {LOGO_FAMILIES.map((family) => (
          <section key={family.kind} id={family.kind} className="bk-section">
            <h2>{family.title}</h2>
            <p className="bk-sub">
              {family.description} PNG sizes are{" "}
              {family.kind === "icon" ? "square, in pixels" : "widths in pixels"}, with transparent backgrounds.
            </p>
            <div className={`bk-grid bk-grid-${family.kind}`}>
              {family.variants.map(({ variant, label, onDark, note }) => (
                <div key={variant} className="bk-card">
                  <div className={`bk-preview bk-preview-${family.kind}${onDark ? " bk-dark" : ""}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={logoSvgPath(family.kind, variant)} alt={`HomeLoanAgents ${family.title.toLowerCase()}, ${label.toLowerCase()}`} />
                  </div>
                  <div className="bk-card-body">
                    <h3>
                      {label}
                      {note ? <span> · {note}</span> : null}
                    </h3>
                    <CopyUrl label="SVG" value={abs(logoSvgPath(family.kind, variant))} href={logoSvgPath(family.kind, variant)} />
                    {family.pngSizes.map((size) => (
                      <CopyUrl
                        key={size}
                        label={`PNG ${size}`}
                        value={abs(logoPngPath(family.kind, variant, size))}
                        href={logoPngPath(family.kind, variant, size)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section id="avatar" className="bk-section">
          <h2>Social avatar</h2>
          <p className="bk-sub">
            The icon centered on a solid white square, for profile pictures on sites that don&apos;t keep transparency.
          </p>
          <div className="bk-grid bk-grid-icon">
            <div className="bk-card">
              <div className="bk-preview bk-preview-icon bk-plain">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarPngPath(400)} alt="HomeLoanAgents social avatar" />
              </div>
              <div className="bk-card-body">
                <h3>White square</h3>
                {AVATAR_SIZES.map((size) => (
                  <CopyUrl key={size} label={`PNG ${size}`} value={abs(avatarPngPath(size))} href={avatarPngPath(size)} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="favicon" className="bk-section">
          <h2>Favicon &amp; app icons</h2>
          <p className="bk-sub">The files the website itself uses for browser tabs and home-screen icons.</p>
          <div className="bk-grid bk-grid-icon">
            {ICON_FILES.map((file) => (
              <div key={file.path} className="bk-card">
                <div className="bk-preview bk-preview-icon bk-plain">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={file.path} alt={file.label} className={file.path === "/favicon.ico" ? "bk-favicon" : undefined} />
                </div>
                <div className="bk-card-body">
                  <h3>
                    {file.label}
                    <span> · {file.detail}</span>
                  </h3>
                  <CopyUrl label="URL" value={abs(file.path)} href={file.path} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="colors" className="bk-section">
          <h2>Colors</h2>
          <p className="bk-sub">Click Copy for the hex code. CSS token names match the website&apos;s stylesheet.</p>
          {COLOR_GROUPS.map((group) => (
            <div key={group.title} className="bk-color-group">
              <h3>{group.title}</h3>
              <p className="bk-sub">{group.description}</p>
              <div className={group.title === "Brand colors" ? "bk-swatches bk-swatches-lg" : "bk-swatches"}>
                {group.swatches.map((s) => (
                  <div key={s.token} className="bk-swatch">
                    <div
                      className={`bk-chip${isLight(s.hex) ? " bk-chip-light" : ""}`}
                      style={{ background: s.hex }}
                    >
                      <span>{s.hex}</span>
                    </div>
                    <div className="bk-swatch-body">
                      <strong>{s.name}</strong>
                      {s.use ? <span className="bk-use">{s.use}</span> : null}
                      <CopyUrl label="HEX" value={s.hex} />
                      <span className="bk-meta">
                        {hexToRgb(s.hex)} · <code>{s.token}</code>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="fonts" className="bk-section">
          <h2>Fonts</h2>
          <p className="bk-sub">All three are free Google Fonts. The website serves its own copies, linked below.</p>
          <div className="bk-fonts">
            {FONTS.map((font) => (
              <div key={font.name} className="bk-card bk-font">
                <p className="bk-font-sample" style={{ fontFamily: font.cssVar }}>
                  {font.sample}
                </p>
                <div className="bk-card-body">
                  <h3>
                    {font.name}
                    <span> · {font.role}</span>
                  </h3>
                  <p className="bk-meta">Weights: {font.weights}</p>
                  <CopyUrl label="Google" value={font.source} href={font.source} />
                  {font.files.map((file) => (
                    <CopyUrl key={file} label="WOFF2" value={abs(file)} href={file} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
