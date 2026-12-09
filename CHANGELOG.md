# Changelog

## [Unreleased]

## [1.7.1] — 2026-12-09

### Changed
- The Hollywood and OMSI scrapers run a leaner browser (skips images and fonts where it can, caps memory), easing the memory spike on the small home server they run on. Listings are unchanged.

## [1.7.0] — 2026-11-04

### Added
- Subscribe from the footer: a calendar of every showtime (all venues), a calendar per venue, and an RSS feed of films as they first appear on any schedule. Calendars refresh with each scrape. The RSS feed is advertised in the page head so feed readers find it from the site URL.

### Fixed
- Duplicate film entries. A projection format in a venue's title ("WILDWOOD (Digital)", "The Evil Dead (35mm)", "… on 16mm") split one film into two listings and usually kept it from matching TMDB; the format now moves onto the showtime instead. Listings that resolve to the same film under different titles ("Godzilla Minus Zero" and "Godzilla Minus Zero - Opening Night Event") are combined, with the event noted on its showtimes. ALL-CAPS venue titles give way to normal casing when both appear.

## [1.6.1] — 2026-11-04

### Fixed
- The 1.6.0 UI release never deployed: the root `tsconfig.json` type-checked `pi-scraper/` (a separate package with its own `node_modules`), so the CI build failed on its `patchright` import. `pi-scraper` is now excluded. UI builds had been broken this way since 2026-10-25.

### Added
- Scrape health alerts: per-venue history in `state/venue-health.json` plus ntfy phone pushes when a scraper fails 2 runs in a row, a usually-busy venue returns an empty week, or the whole scrape job fails (and when each clears). Scrapes now run 3x daily, off the top of the hour.

## [1.6.0] — 2026-11-03

### Added
- "Browse by movie" picker under the date cards (desktop and mobile drawer): lists every film showing this week, A–Z with showtime counts. Picking one opens a single-film focus view with the week's showtimes grouped by theater (A–Z), then by day. Ignores the date/venue/genre/search filters but respects "Hide past". Reuses the slide-over detail view, so it works on desktop too.

### Changed
- The desktop "Show more filters" toggle is now an underlined text link ("Show more filters…" / "Hide extended filters…") instead of a chip, so it reads as disclosure rather than another filter.

### Fixed
- Cinemagic showtimes had been missing since 2026-10-27, when the theater moved its ticketing to the INDY platform and its film pages became a client-rendered SPA. The scraper now queries INDY's GraphQL API directly (plain HTTP, no browser), which also yields director, runtime, synopsis, and release year. It now warns when a whole week comes back empty instead of failing silently.

## [1.5.0] — 2026-07-19

### Added
- Avalon Theatre (Wunderland Games) as a scraped venue — same Webedia/Gatsby `boxofficeapi` platform as Academy Theater, different base URL and theater ID. No ticket URLs available from this venue's API.
- Film overview (TMDB synopsis) shown in the expanded desktop film list, below the genre tags.
- Mobile film cards now open a full-size detail view: tap a card (or its chevron) to slide the list over and reveal poster, title, year, director, runtime, genres, ratings, overview, and showtimes by venue — same by-venue listing as the desktop view, via a new shared `ShowtimesByVenue` component. Swipe transition is CSS-driven; panel height is measured live via `ResizeObserver` so it always matches whichever panel (list or detail) is actually showing.

### Fixed
- The mobile detail view could render up to ~1700px of blank space below its content when the film list itself was much taller (e.g. with "hide past" off) — the list and detail panels shared a flex row, whose height sizes to the taller sibling. Panels are now positioned independently, with height tracked per-panel instead of shared.

## [1.4.2] — 2026-07-06

### Fixed
- The current day could disappear from the schedule — the site would open on tomorrow instead of today — when the daily scrape ran in the evening. The scraper computed its 7-day window in UTC, so after 5pm Pacific it had already rolled over to "tomorrow" and trimmed out the rest of the current day. The scrape window and the site's notion of "today" are now both anchored to Portland time, so today always appears (showing the "no more showtimes today" state once the day's screenings have passed).

## [1.4.0] — 2026-07-06

### Removed
- The venue map — both the desktop embedded map and the mobile "See venues on map" link. It wasn't earning its space.

### Fixed
- Desktop regressions from the 1.3.0 mobile rework: search, venue, and genre filters collapse behind "Show more filters" again (they'd been left always-expanded), and the results heading now shares a single row with the sort controls, directly above the film list.

## [1.3.0] — 2026-07-06

### Added
- Mobile controls are now a pull-down "More options" menu: a slim yellow bar pinned at the top of the screen opens a modal-style drawer (over a dimmed, blurred backdrop) holding the date picker, filters, search, and sort. Close it via the backdrop, the Escape key, or the bar itself — which, while open, shows the live result count ("60 showtimes for Tue, Jul 7 (3 filtered out)") so you can see what your filters produce before collapsing back to the list.
- On mobile, "See venues on map" opens a Google map of all venues (handing off to your maps app) instead of embedding the cramped map; desktop keeps the inline map.

### Changed
- Film list uses compact rows on mobile and expanded rows on desktop automatically; the manual compact/expanded toggle has been removed.
- Venue and genre filters are always visible now (no expand/collapse), with "All venues" / "All genres" as the clear-all defaults.
- Filter shortcuts (Matinee, < 2h, Hide past, Hide unverified) restyled as pills, consistent with the venue and genre chips.
- "No more showtimes today" empty state is centered in the viewport.

### Removed
- "Hide McMenamins" toggle — the "Not McMenamins" venue chip already covers it.

### Fixed
- Scrape runs no longer hang after finishing (which had been consuming the full CI job timeout and could delay showtime updates); an overall run watchdog was added as a backstop.

## [1.2.0] — 2026-07-03

### Added
- Rotten Tomatoes, IMDb, and Metacritic ratings via the OMDb API, keyed off the IMDb ID already resolved during TMDB enrichment. Shown as badges next to runtime (RT and Metacritic are critic scores, IMDb is audience). Requires an `OMDB_API_KEY` env var (and GitHub secret for CI) — best-effort per rating, a missing score for any of the three just doesn't show that badge; matched films with none of the three show a "Ratings unavailable" note instead.
- "Score" sort chip: averages whichever of the three ratings are available (IMDb normalized to a 0-100 scale) and sorts descending — unrated titles (often brand-new releases OMDb hasn't caught up on) sort first rather than being penalized for lacking data.
- Mobile layout polish (first pass): responsive breakpoints for the date-card picker, filter toggle row (scrolls instead of wrapping), and showtime rows, which previously had no mobile styling at all — another pass still planned
- Sort chips renamed/reordered for clarity: A–Z (now default), Showtime, Runtime, Score
- OMDb attribution added to footer alongside existing TMDB credit
- Removed the "Small Screens PDX / Independent cinema in Portland" page header — wasn't adding anything above the filter bar

### Fixed
- OMSI Empirical Theatre showtimes were frequently missing — now load reliably
- Hollywood Theatre showtimes could silently go stale or drop out — now load reliably

---

## [1.1.0] — 2026-07-02

### Added
- Date picker replaced with 7 calendar-day cards spanning the full width, styled like tear-off calendar pages (month strip, large day-of-month, weekday); day numbers shown as ordinals ("1st", "22nd")
- "No more showtimes today" empty state with a "View tomorrow" link when the day isn't empty, just past — distinct from a genuinely showtime-free day
- "Hide McMenamins" and "Hide unverified" filter toggles; all toggle buttons now show a live count (e.g. "Matinee (5)", "Hide unverified (2)")
- Results heading ("Showtimes July 2nd, 2026 (61 shown, 15 filtered out)") between the filters panel and the sort row
- Venue map moved out of the header into a collapsed-by-default "See venues on map (N)" section with a folded-map SVG icon
- TMDB matching now falls back to stripping event flair from venue titles ("BACKROOMS: Everything Must Go Ed. w/ Extra Footage", "UNCLE SAM (1996) ON THE FOURTH OF JULY") when the verbatim title doesn't match, using conservative disambiguation (unique result, unique year, or exact-title-with-release-date) to avoid false matches
- `Film.match_confidence` ("verified" | "fallback") and `Showtime.event_note` — surfaced in the UI as an amber "Possible mismatch" badge and inline showtime annotation, respectively
- "Unverified" and "Possible mismatch" badges are now links that open a pre-filled GitHub issue for reporting a bad match
- `Film.imdb_id` fetched from TMDB — film titles link directly to the matched IMDB page instead of an IMDB search query
- Per-run scrape logs appended to `public/data/scrape.log` (gitignored, local-only) for debugging scraper failures

### Fixed
- McMenamins venue set was missing Mission Theater (only had Baghdad + Kennedy School), undercounting the "Not McMenamins" filter
- Hollywood Theatre scraper was surfacing non-screening WordPress posts (classes, talks, podcast-style series) as if they were showtimes — added title-based exclusions ("The World is Wrong About…" prefix, "Jim Jarmusch's America") after confirming via Hollywood's own show data that these aren't ticketed screenings
- "Devo 250: The Beginning Was The End" at Hollywood now correctly resolves to the real 1976 Devo film via a curated TMDB override

---

## [1.0.0] — 2026-06-19

### Added
- GitHub Actions deploy workflow — push a `release-1.x.x` tag to build and rsync to NearlyFreeSpeech.net
- Filter UX: opt-in model (empty = All; first click narrows to one venue/genre; additional clicks expand selection); "Not McMenamins" preset shortcut
- "Hide past showtimes" toggle (on by default)
- Compact/Expanded view toggle moved inline with sort controls
- Show/Hide filters panel (search, venue, genre) — hidden by default, slides open; auto-reveals when a filter is applied from the film list
- Venue names and genre tags in film rows clickable as filter shortcuts, with tooltips
- Ticket icon link (🎟↗) next to each venue's showtimes → venue's own film page
- Poster click → full-size modal; film title click → IMDB search in new tab
- Runtime displayed as human-readable text (e.g. "50 minutes", "1 hour", "2 hrs 15 mins")
- Date labels show full date context ("Today (Thu, Jun 19)", "Tomorrow (Fri, Jun 20)")
- Clear (✕) button inline after active filter summary

### Fixed
- "Today" and the explicit date entry now always match — UTC date bug (using `toISOString()` after 5pm Pacific returned the next day's date; fixed using local `getFullYear/getMonth/getDate`)
- Custom date picker chevron spacing (replaced browser-native arrow with `appearance: none` + CSS `::after` overlay)
- Collapsible caret moved to left of label as bullet prefix

---

## [0.4.0] — 2026-06-19

### Added
- Next.js frontend (`app/`) with `output: 'export'` static build — fetches `upcoming.json` client-side
- **What's on view** — default landing page showing showtimes for a selected date across all venues
- Date picker dropdown (2-week window), defaults to today
- Expanded layout — film poster, title, year, director, runtime, genres, showtimes grouped by venue
- Compact layout — dense single-line format, no poster; toggle persisted to `localStorage`
- Fuzzy search via Fuse.js across title (weight 4), genre (2), venue name (1.5), director (1) with match character highlighting in results
- Genre filter (multi-select chips, collapsible), venue filter (collapsible), both default to collapsed with active-selection summary shown in header
- Matinee toggle (before 5pm) and < 2h runtime toggle, inline next to date picker
- Sort by showtime, A–Z, or runtime; RT Score placeholder (greyed out, planned)
- Genre and venue chips disabled with tooltip when no showtimes available on selected date
- TMDB poster images hotlinked from `image.tmdb.org/t/p/w154`
- TMDB attribution in footer

---

## [0.3.0] — 2026-06-19

### Added
- Clinton Street Theater scraper (`src/scrapers/clinton-street.ts`) — The Events Calendar REST API (`/wp-json/tribe/events/v1/events`); strips series labels ("Church of Film:", "Cult Sensation:", Rocky Horror shadowcast suffixes); decodes HTML entities via cheerio
- Laurelhurst Theater scraper (`src/scrapers/laurelhurst.ts`) — parses `var gbl_movies` JSON blob embedded in homepage HTML; `dateTimeCMP` field (YYYYMMDDHHMM) parsed directly; open caption variants normalized and merged
- McMenamins scraper (`src/scrapers/mcmenamins.ts`) — covers Baghdad Theater and Kennedy School Theater via server-rendered HTML; one scraper, two venues via `VENUES` array; OCAP variants normalized
- Academy Theater scraper (`src/scrapers/academy.ts`) — Webedia CMS REST API (`/api/gatsby-source-boxofficeapi/*`); no Playwright needed; theater ID `X07OU`
- Living Room Theaters scraper (`src/scrapers/living-room.ts`) — Playwright + GraphQL (`pdx.livingroomtheaters.com/graphql`); Portland site ID `317`; custom headers established via page load; showings queried in parallel per date via `page.evaluate`
- OMSI Empirical Theatre scraper (`src/scrapers/omsi.ts`) — Cheerio on `omsi.edu` to extract event UUIDs; Eventbrite white-label REST API (`tickets.omsi.edu/cached_api`) for event details, available dates, and UTC session times; no Playwright needed; non-film categories filtered via `category` field
- Partial scrape support — `npm run scrape [venue-id...]` runs only the specified scrapers and patches the existing `upcoming.json` (strips old showtimes for those venues, merges fresh data, re-enriches new titles); full per-venue npm scripts added
- `SCRAPERS` registry in `src/scrape.ts` mapping scraper IDs to functions and covered venue IDs

### Fixed
- `mergeFilms()` now deduplicates case-insensitively (`"STOP! THAT! TRAIN!"` + `"Stop! That! Train!"` → one record)

---

## [0.2.0] — 2026-05-31

### Added
- TMDB enrichment (`src/enrich.ts`) — film records now include canonical TMDB ID, poster path, director, genres, corrected runtime, and overview
- Enrichment cache (`data/enrichment-cache.json`) — successful TMDB lookups persisted across runs; only new films and previous failures hit the API
- Failed-match queue — unmatched films written to `public/data/failed-matches.json` with a console warning listing what needs manual attention
- `TMDB_ID_OVERRIDES` map in `src/enrich.ts` for venue title typos and obscure films that don't match via search (first entry: "964 Pinnochio" → TMDB 50162)
- `--force` flag (`npm run scrape:force`) to bypass cache and re-enrich all films
- Cross-scraper film deduplication in `src/scrape.ts` — films shared across venues are merged before enrichment, so TMDB is called once per unique title per run
- `src/cache.ts` — cache read/write utilities
- `src/scrape.ts` — main pipeline entry point wiring scraping, merging, enrichment, and output together
- `.env.example` for TMDB API key setup

---

## [0.1.0] — 2026-05-31

### Added
- Project scaffold: `package.json`, `tsconfig.json`, `.gitignore`
- `src/types.ts` — core data model (`Film`, `Showtime`, `Venue`, `Schedule`)
- Cinemagic scraper (`src/scrapers/cinemagic.ts`) — fetches `tickets.thecinemagictheater.com/now-showing/`, follows each film page, extracts title, runtime, overview, genres, and all upcoming showtimes via JSON-LD + cheerio
- `npm run scrape:cinemagic` for standalone scraper testing
- Venue site audit covering all 11 target venues — rendering approach, ticketing platform, and scrape difficulty documented in PLAN.md
