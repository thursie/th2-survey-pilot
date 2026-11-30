# TH2 survey gateway — v0.4.0-DEV (development branch)

Static public gateway for the TH2 hotel-review survey. It shows a short invitation, assigns each browser to one of two Google Forms with a fair coin (Bernoulli 0.5, no guarantee of exactly equal group sizes) and opens the assigned Form. The group and the run ID are kept in the browser's local storage, so a refresh or return visit opens the same Form. There is no server and no central logging.

**Status of this branch: development only.** It is not merged into `main` and the survey is not launched. `config.js` ships with `status: "NOT_OPEN"`, so the page shows "survey not open yet".

## What the participant sees
Research title, a short neutral invitation and a "Bắt đầu khảo sát" button. The page never shows TEST labels, group names, hypotheses or any other leading information. Three states are driven by `status` in `config.js`: `NOT_OPEN`, `OPEN`, `CLOSED`. An invalid configuration shows a generic "temporarily unavailable" message.

## Configuration (`config.js`)
- `status`: `NOT_OPEN` | `OPEN` | `CLOSED`. Change it only after the launch gate has been passed.
- `dataMode`: `TEST` | `LIVE`. Written into the Form's technical field MODE; run IDs start with `TEST-` or `LIVE-`.
- `version`: written into the Form's technical field FORM_VERSION.
- `text.organization`, `text.contact`: optional lines shown under the invitation; left empty until the research unit and contact are confirmed. Nothing is invented.
- `forms.HUMAN`, `forms.AI`: public `viewform` links and the four technical entry IDs (RUN_ID, RS_ASSIGN, MODE, FORM_VERSION). Group codes: Human = 0, AI = 1; the target Form determines FORM_ARM.

## Not in this repository
Response data, personal information, credentials, edit/admin links, Google Sheets links and Form owner details. The `viewform` links are the public participant links and are required for the gateway to work.

## Checks
Config validation and gateway behaviour are covered by Node/jsdom tests and a mobile (390 px) browser run; see the acceptance report. Academic content and the questionnaire remain subject to supervisor approval.
