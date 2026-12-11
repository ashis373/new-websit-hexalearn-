/**
 * HexaLearn Enterprise First-Party Telemetry & Event Ingestion Client
 * Phase 3V: Real First-Party Telemetry & Attribution Pipeline
 */

export type TelemetryEventName =
  | 'PAGE_VIEW'
  | 'INDUSTRY_VIEW'
  | 'SERVICE_VIEW'
  | 'CASE_STUDY_VIEW'
  | 'CTA_CLICK'
  | 'CONTACT_FORM_START'
  | 'CONTACT_FORM_SUBMIT'
  | 'NEWSLETTER_SUBMIT'
  | 'RESOURCE_VIEW'
  | 'SCROLL_DEPTH'
  | 'SESSION_START'
  | 'SESSION_END';

export interface TelemetryPayload {
  eventName: TelemetryEventName;
  eventCategory?: 'NAVIGATION' | 'EXPLORATION' | 'ENGAGEMENT' | 'CONVERSION';
  route: string;
  entityType?: 'INDUSTRY' | 'SERVICE' | 'CASE_STUDY' | 'CTA' | 'FORM';
  entityId?: string;
  metadata?: Record<string, any>;
}

class TelemetryService {
  private sessionId: string;
  private anonymousVisitorId: string;

  constructor() {
    this.sessionId = this.getOrCreateSessionId();
    this.anonymousVisitorId = this.getOrCreateVisitorId();
  }

  private getOrCreateSessionId(): string {
    let sId = sessionStorage.getItem('hexalearn_telemetry_sid');
    if (!sId) {
      sId = 'sess_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
      sessionStorage.setItem('hexalearn_telemetry_sid', sId);
    }
    return sId;
  }

  private getOrCreateVisitorId(): string {
    let vId = localStorage.getItem('hexalearn_telemetry_vid');
    if (!vId) {
      vId = 'anon_' + Math.random().toString(36).substring(2, 15) + '_' + Date.now();
      localStorage.setItem('hexalearn_telemetry_vid', vId);
    }
    return vId;
  }

  /**
   * Track meaningful business event without blocking public DOM interaction
   */
  public async trackEvent(payload: TelemetryPayload): Promise<void> {
    try {
      const body = JSON.stringify({
        session_id: this.sessionId,
        anonymous_visitor_id: this.anonymousVisitorId,
        event_name: payload.eventName,
        event_category: payload.eventCategory || 'EXPLORATION',
        route: payload.route || window.location.pathname,
        entity_type: payload.entityType,
        entity_id: payload.entityId,
        metadata: payload.metadata,
        timezone: typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : undefined
      });

      const endpoint = window.location.pathname.startsWith('/dev/website-transformation')
        ? '/dev/website-transformation/backend/api/telemetry.php'
        : '/backend/api/telemetry.php';

      // Use sendBeacon if available, otherwise fetch non-blocking
      if (navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, body);
      } else {
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body,
          keepalive: true
        }).catch(() => {});
      }
    } catch {
      // Non-blocking catch guarantees public experience is never affected
    }
  }

  public trackPageView(route: string): void {
    this.trackEvent({
      eventName: 'PAGE_VIEW',
      eventCategory: 'NAVIGATION',
      route
    });
  }

  public trackIndustryView(industryId: string, industryName: string): void {
    this.trackEvent({
      eventName: 'INDUSTRY_VIEW',
      eventCategory: 'EXPLORATION',
      route: window.location.pathname,
      entityType: 'INDUSTRY',
      entityId: industryId,
      metadata: { industryName }
    });
  }

  public trackServiceView(serviceId: string, practice: string): void {
    this.trackEvent({
      eventName: 'SERVICE_VIEW',
      eventCategory: 'EXPLORATION',
      route: window.location.pathname,
      entityType: 'SERVICE',
      entityId: serviceId,
      metadata: { practice }
    });
  }

  public trackCTA(ctaId: string, label: string, destination: string): void {
    this.trackEvent({
      eventName: 'CTA_CLICK',
      eventCategory: 'ENGAGEMENT',
      route: window.location.pathname,
      entityType: 'CTA',
      entityId: ctaId,
      metadata: { label, destination }
    });
  }
}

export const Telemetry = new TelemetryService();
