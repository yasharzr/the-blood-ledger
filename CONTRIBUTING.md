# Contributing to The Blood Ledger

Thank you for helping document the truth. Every event you add is an act of resistance against a regime that relies on silence and forgetting.

## How to Contribute

1. **Fork** this repository
2. **Create a branch** for your additions (`git checkout -b add-events-march`)
3. **Add events** to `data.js` following the format below
4. **Submit a pull request** with a clear description of what you added

## Event Data Format

Events are stored in `data.js` as a JavaScript object keyed by month-day (e.g., `"3-15"` = March 15):

```javascript
"3-15": [
    {
        year: 2023,
        title: "Short descriptive title",
        desc: "Detailed description of what happened. Include names, locations, and numbers where known.",
        src: "Source Organization, 'Report Title', Year",
        url: "https://link-to-source.org/report",   // optional but preferred
        deaths: 10                                     // optional — only for major events with known death tolls
    },
    // ... more events on this date
],
```

### Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `year` | number | Year the event occurred (1979–2025) |
| `title` | string | Short title (under 80 characters) |
| `desc` | string | Detailed description (1-3 sentences) |
| `src` | string | Source citation: Organization, Report Title, Year |

### Optional Fields

| Field | Type | Description |
|-------|------|-------------|
| `url` | string | Link to the source document or news article |
| `deaths` | number | Number of people killed (only for well-documented events) |

## Source Requirements

**Only credible sources are accepted.** Events must be documented by at least one of:

- **Human rights organizations**: Amnesty International, Human Rights Watch, Iran Human Rights (IHRNGO), Abdorrahman Boroumand Foundation
- **International bodies**: United Nations, EU Parliament, OSCE
- **Press freedom organizations**: Reporters Without Borders (RSF), Committee to Protect Journalists (CPJ)
- **Verified news outlets**: Reuters, BBC, AP, AFP, Al Jazeera
- **Government reports**: US State Department, UK Foreign Office, Canadian Parliament
- **Court records**: International court rulings, national court verdicts (e.g., Mykonos trial, AMIA investigation)

**Not accepted**: Social media posts, unverified blogs, partisan political organizations without independent verification.

## Guidelines

### Do
- Include full source citations with organization name and report title
- Add URLs to sources when available (preferably direct links to reports)
- Cover all decades (1979–2025) — the 1990s and 2000s are underrepresented
- Document lesser-known events (ethnic minorities, religious persecution, LGBTQ+ persecution)
- Keep descriptions factual and precise
- Maintain 3-4 events per day where possible

### Don't
- Add events without credible sources
- Duplicate existing events (check the date first)
- Editorialize — let the facts speak for themselves
- Add speculative or unverified death tolls
- Modify the `deaths.js` annual baseline without discussion in an issue first

## Annual Death Toll Data

The `deaths.js` file contains annual death toll estimates used by the animated counter. **Do not modify this file in a PR** — changes to annual totals should be proposed in a GitHub Issue with supporting source documentation.

## Code of Conduct

This is a human rights documentation project. Contributors are expected to:

- Treat all victims and their families with dignity
- Maintain factual accuracy above all else
- Not use this project for partisan political purposes
- Respect the gravity of the events being documented

## Questions?

Open an issue if you have questions about formatting, sources, or whether an event qualifies for inclusion.

---

*Every documented event is a name the regime tried to erase. Every contribution makes forgetting harder.*
