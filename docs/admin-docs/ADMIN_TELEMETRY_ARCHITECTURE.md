# HexaLearn First-Party Telemetry & Attribution Architecture (Phase 3V)

## 1. Architectural Overview

Phase 3V establishes a privacy-conscious, first-party digital experience telemetry engine:

```text
Public Visitor (Anonymous)
      ↓
Invisible Telemetry Client (sendBeacon / keepalive)
      ↓
/backend/api/telemetry.php
      ↓
MySQL (analytics_sessions & analytics_events)
      ↓
Attribution & Funnel Aggregation Engine
      ↓
Admin Executive Intelligence Dashboard
```

---

## 2. Canonical Business Event Taxonomy

- `PAGE_VIEW`: Route transitions across the public application.
- `INDUSTRY_VIEW`: Deep-dive exploration of the 10 Industry Solutions (`/industries/...`).
- `SERVICE_VIEW`: Technical engagement across the 28 Canonical Services (`/services/...`).
- `CASE_STUDY_VIEW`: Verification of enterprise proof and client outcome stories.
- `CTA_CLICK`: Commercial engagement triggers across primary headers, hero sections, and modals.
- `CONTACT_FORM_START` & `CONTACT_FORM_SUBMIT`: Inbound consultation scoping flow.

---

## 3. Privacy & Non-Blocking Resilience Model

1. **Anonymous Sessionization**: Relies on random alphanumeric tokens (`sess_*`, `anon_*`). No personally identifiable information, passwords, or fingerprinting.
2. **Zero Public Overhead**: Uses `navigator.sendBeacon` with background execution, ensuring zero render-blocking latency or UI disruption on the public website.
3. **Database Transparency**: The Control Center cleanly distinguishes `LIVE DATABASE` streaming telemetry from `BENCHMARK SEED DATA`.
