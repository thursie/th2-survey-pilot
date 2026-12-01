# TH2 survey gateway — v1.0.0 (pre-launch, NOT OPEN)

Static public gateway for the TH2 hotel-review survey. It shows a short invitation, assigns each browser to one of two Google Forms with a fair coin (Bernoulli 0.5, no guarantee of exactly equal group sizes) and opens the assigned Form. The group and the run ID are kept in the browser's local storage, so a refresh or return visit opens the same Form. There is no server and no central logging.

**Status: prepared for production but NOT launched.** `config.js` ships with `status: "NOT_OPEN"` (mode `PRODUCTION`, data mode `LIVE`), so the page only shows "survey not open yet". Switching to `OPEN` is a separate, gated step that requires the launch gate to pass first; nothing in this repository opens the survey by itself.

## What the participant sees
Research title, a short neutral invitation and a "Bắt đầu khảo sát" button. The page never shows TEST labels, group names, hypotheses or any other leading information. Three states are driven by `status` in `config.js`: `NOT_OPEN`, `OPEN`, `CLOSED`. An invalid configuration shows a generic "temporarily unavailable" message.

## Configuration (`config.js`)
- `status`: `NOT_OPEN` | `OPEN` | `CLOSED`. Change it only after the launch gate has been passed.
- `mode`: `PILOT` | `PRODUCTION`. `PRODUCTION` must be paired with `dataMode: "LIVE"` and the reverse; the page refuses any other combination (it shows the generic "temporarily unavailable" message instead of opening). A production `version` must be plain `X.Y.Z` and a production `studyKey` must start with `TH2-PROD-` and must not contain TEST, PILOT or DEV.
- `dataMode`: `TEST` | `LIVE`. Written into the Form's technical field MODE; run IDs start with `TEST-` or `LIVE-`. A stored TEST assignment is never reused on a LIVE page.
- `version`: written into the Form's technical field FORM_VERSION.
- `text.organization`, `text.contact`: optional lines shown under the invitation; left empty until the research unit and contact are confirmed. Nothing is invented.
- `forms.HUMAN`, `forms.AI`: public `viewform` links and the four technical entry IDs (RUN_ID, RS_ASSIGN, MODE, FORM_VERSION). Group codes: Human = 0, AI = 1. The target Form (not the pre-filled value) determines FORM_ARM; the pre-filled RS_ASSIGN is only a cross-check because a link can be edited by anyone. Entry IDs are read from the published `viewform` of each Form and are not assumed to survive copying a Form.

## Not in this repository
Response data, personal information, credentials, edit/admin links, Google Sheets links and Form owner details. The `viewform` links are the public participant links and are required for the gateway to work.

## Checks
Config validation and gateway behaviour are covered by Node/jsdom tests (41 checks) and a mobile (390 px) browser run; see the handover report. Academic content and the questionnaire remain subject to supervisor approval.
