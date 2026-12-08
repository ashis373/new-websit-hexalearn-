
import React, { useState } from 'react';
import { getAppUrl } from '../../../urlHelper';
import {
  Globe,
  Smartphone,
  Layers,
  Cpu,
  WifiOff,
  Database,
  BatteryCharging,
  ShieldCheck,
  ArrowUpRight,
  Check,
  Activity,
  ArrowRight,
  Monitor,
  CircleCheck,
  RefreshCw,
  Code2,
  Radio,
  GraduationCap,
} from 'lucide-react';

type Capability = {
  number: string;
  title: string;
  description: string;
  chip: string;
  icon: React.ElementType;
  color: string;
  stages: string[];
  focus: string;
  checks: string[];
};

const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Web application testing',
    description:
      'Validate forms, navigation, authentication, dashboards, and transaction workflows across modern web applications.',
    chip: 'WEB',
    icon: Globe,
    color: '#49A429',
    stages: ['UI', 'BROWSER', 'API', 'RELEASE'],
    focus: 'Browser and workflow verification',
    checks: [
      'Functional workflows and business rules',
      'Session management and authentication',
      'Cross-browser and viewport validation',
    ],
  },
  {
    number: '02',
    title: 'Mobile application testing',
    description:
      'Evaluate iOS and Android applications across supported devices, operating systems, interactions, and real-world usage scenarios.',
    chip: 'MOBILE',
    icon: Smartphone,
    color: '#00B8BE',
    stages: ['BUILD', 'DEVICE', 'NETWORK', 'RELEASE'],
    focus: 'Device and application validation',
    checks: [
      'Native and hybrid application flows',
      'Device behavior and permissions',
      'Installation and app lifecycle',
    ],
  },
  {
    number: '03',
    title: 'Responsive UI testing',
    description:
      'Verify layouts, typography, touch targets, navigation, and media behavior across screen sizes and orientations.',
    chip: 'INTERFACE',
    icon: Layers,
    color: '#B78A20',
    stages: ['LAYOUT', 'VIEWPORT', 'INTERACTION', 'REVIEW'],
    focus: 'Responsive layout verification',
    checks: [
      'Layout and breakpoint behavior',
      'Text reflow and content overflow',
      'Touch interaction and visual consistency',
    ],
  },
  {
    number: '04',
    title: 'Device and OS compatibility',
    description:
      'Identify compatibility issues across the agreed device matrix, operating system versions, browsers, and hardware configurations.',
    chip: 'COMPATIBILITY',
    icon: Cpu,
    color: '#49A429',
    stages: ['DEVICE', 'OS', 'BROWSER', 'REPORT'],
    focus: 'Device matrix verification',
    checks: [
      'Supported OS and browser combinations',
      'Device-specific rendering and behavior',
      'Compatibility defect tracking',
    ],
  },
  {
    number: '05',
    title: 'Network and interruption testing',
    description:
      'Assess how applications respond to unstable connectivity, backgrounding, interruptions, timeouts, and recovery scenarios.',
    chip: 'RESILIENCE',
    icon: WifiOff,
    color: '#00B8BE',
    stages: ['CONNECT', 'INTERRUPT', 'RECOVER', 'VERIFY'],
    focus: 'Connectivity and recovery checks',
    checks: [
      'Network loss and reconnection',
      'Retry and timeout behavior',
      'Background and foreground transitions',
    ],
  },
  {
    number: '06',
    title: 'API and integration testing',
    description:
      'Validate API contracts, backend responses, connected services, data synchronization, and error handling across integrations.',
    chip: 'INTEGRATION',
    icon: Database,
    color: '#B78A20',
    stages: ['REQUEST', 'API', 'DATABASE', 'VERIFY'],
    focus: 'API and data-flow verification',
    checks: [
      'Request, response, and schema validation',
      'Authentication and error responses',
      'Integration and synchronization workflows',
    ],
  },
  {
    number: '07',
    title: 'Performance and resource testing',
    description:
      'Investigate response times, memory consumption, CPU usage, battery impact, and stability under representative workloads.',
    chip: 'PERFORMANCE',
    icon: BatteryCharging,
    color: '#49A429',
    stages: ['LOAD', 'CPU/MEM', 'STABILITY', 'REPORT'],
    focus: 'Application resource monitoring',
    checks: [
      'Load and response-time behavior',
      'Memory and CPU usage patterns',
      'Sustained usage and resource monitoring',
    ],
  },
  {
    number: '08',
    title: 'App store readiness testing',
    description:
      'Review release readiness, permission handling, platform requirements, privacy disclosures, and submission-related risks.',
    chip: 'RELEASE',
    icon: ShieldCheck,
    color: '#00B8BE',
    stages: ['BUILD', 'PRIVACY', 'REVIEW', 'RELEASE'],
    focus: 'Release readiness validation',
    checks: [
      'Platform guideline review',
      'Permission and privacy behavior',
      'Build configuration and release checks',
    ],
  },
];

const stageDescriptions: Record<string, string> = {
  UI: 'Interface behavior',
  BROWSER: 'Browser compatibility',
  API: 'Service communication',
  RELEASE: 'Release readiness',
  BUILD: 'Build configuration',
  DEVICE: 'Device behavior',
  NETWORK: 'Network conditions',
  LAYOUT: 'Layout consistency',
  VIEWPORT: 'Viewport coverage',
  INTERACTION: 'Interaction states',
  REVIEW: 'Visual review',
  OS: 'Operating system',
  REPORT: 'Test reporting',
  CONNECT: 'Connectivity checks',
  INTERRUPT: 'Interruption handling',
  RECOVER: 'Recovery behavior',
  REQUEST: 'Request validation',
  DATABASE: 'Data integrity',
  VERIFY: 'Result verification',
  LOAD: 'Workload behavior',
  'CPU/MEM': 'Resource usage',
  STABILITY: 'Stability checks',
  PRIVACY: 'Privacy and permissions',
};

interface AppTestingCapabilitiesProps {
  onNavigate?: (route: string) => void;
}

export const AppTestingCapabilities: React.FC<AppTestingCapabilitiesProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = capabilities[activeIndex];

  return (
    <section
      id="section-capabilities"
      className="qa-capabilities"
      aria-labelledby="qa-capabilities-title"
    >
      <style>{`
        .qa-capabilities {
          --qa-green: #49A429;
          --qa-gold: #B78A20;
          --qa-cyan: #00B8BE;
          --qa-navy: #000c22;
          --qa-navy-soft: #001738;
          --qa-font-heading: var(--font-heading, 'Plus Jakarta Sans', 'Inter', sans-serif);
          --qa-font-body: var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, sans-serif);

          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          color: #334155;
          font-family: var(--qa-font-body);
          overflow: hidden;
        }

        .qa-capabilities *,
        .qa-capabilities *::before,
        .qa-capabilities *::after {
          box-sizing: border-box;
        }

        .qa-container {
          width: 100%;
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .qa-section-header {
          max-width: 840px;
          margin: 0 auto clamp(2rem, 3.5vw, 3rem);
          text-align: center;
        }

        /* Eyebrow badge, matching the supplied Learning badge */
        .qa-badge-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 0.85rem;
          padding: 0.42rem 0.8rem;
          border: 1px solid rgba(73, 164, 41, 0.2);
          border-radius: 9999px;
          background: rgba(73, 164, 41, 0.07);
          color: var(--brand-primary, #3E8F2A);
          font-size: 0.8rem;
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: 0.01em;
        }

        .qa-badge-pill svg {
          flex-shrink: 0;
          color: var(--brand-primary, #3E8F2A);
        }

        .qa-heading {
          margin: 0 auto 1.1rem;
          color: var(--brand-navy-950, #000c22);
          font-family: var(--qa-font-heading);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.025em;
        }

        

        .qa-intro {
          max-width: 800px;
          margin: 0 auto;
          color: var(--text-secondary, #334155);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* Equal-height desktop columns */
        .qa-workspace {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(1.5rem, 3vw, 2.5rem);
          align-items: stretch;
        }

        /* Left capability list */
        .qa-index {
          min-width: 0;
          height: 100%;
          padding: 0.25rem 0;
        }

        .qa-index-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 0 0 1rem;
          border-bottom: 1px solid #dfe6ed;
        }

        .qa-index-label {
          margin: 0;
          color: #66758a;
          font-size: 0.69rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .qa-index-count {
          color: var(--qa-green);
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 0.8rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .qa-index-list {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .qa-index-item {
          position: relative;
          display: grid;
          width: 100%;
          min-height: 61px;
          grid-template-columns: 29px 32px minmax(0, 1fr) 18px;
          align-items: center;
          gap: 0.7rem;
          padding: 0.8rem 0.6rem 0.8rem 0;
          border: 0;
          border-bottom: 1px solid #edf1f5;
          background: transparent;
          color: #64748b;
          font-family: var(--qa-font-body);
          text-align: left;
          cursor: pointer;
          transition: color 0.2s ease, padding 0.2s ease;
        }

        .qa-index-item::before {
          position: absolute;
          top: 0;
          bottom: 0;
          left: -0.6rem;
          width: 3px;
          background: var(--item-color);
          content: "";
          opacity: 0;
          transform: scaleY(0.5);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .qa-index-item:hover,
        .qa-index-item.is-active {
          color: var(--brand-navy-950, #000c22);
        }

        .qa-index-item.is-active {
          padding-left: 0.55rem;
        }

        .qa-index-item.is-active::before {
          opacity: 1;
          transform: scaleY(1);
        }

        .qa-index-item:focus-visible {
          outline: 2px solid var(--qa-cyan);
          outline-offset: 2px;
        }

        .qa-index-number {
          color: #98a4b3;
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 0.76rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .qa-index-item.is-active .qa-index-number {
          color: var(--item-color);
        }

        .qa-index-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #8492a5;
        }

        .qa-index-item.is-active .qa-index-icon {
          color: var(--item-color);
        }

        .qa-index-title {
          font-size: 0.925rem;
          font-weight: 600;
          line-height: 1.45;
        }

        .qa-index-arrow {
          color: #b5bfcb;
          transition: transform 0.2s ease, color 0.2s ease;
        }

        .qa-index-item.is-active .qa-index-arrow {
          color: var(--item-color);
          transform: translateX(3px);
        }

        /* Right technical workbench */
        .qa-workbench {
          --item-color: var(--qa-green);
          position: relative;
          display: flex;
          flex-direction: column;
          min-width: 0;
          min-height: 0;
          height: 100%;
          overflow: hidden;
          border: 1px solid #18304b;
          background: var(--qa-navy);
          color: #fff;
          isolation: isolate;
        }

        .qa-workbench::before {
          position: absolute;
          z-index: -1;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,184,190,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,184,190,.045) 1px, transparent 1px);
          background-size: 30px 30px;
          content: "";
          mask-image: linear-gradient(to bottom, #000, transparent 90%);
        }

        .qa-workbench::after {
          position: absolute;
          z-index: -1;
          top: -145px;
          right: -120px;
          width: 350px;
          height: 350px;
          border: 1px solid rgba(0,184,190,.16);
          border-radius: 50%;
          box-shadow:
            0 0 0 32px rgba(0,184,190,.025),
            0 0 0 66px rgba(0,184,190,.018);
          content: "";
        }

        .qa-workbench-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          min-height: 54px;
          padding: 0.8rem 1.25rem;
          border-bottom: 1px solid rgba(255,255,255,.12);
          background: rgba(0,23,56,.65);
        }

        .qa-workbench-heading {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          min-width: 0;
          color: #e3ebf4;
          font-size: 0.69rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .qa-workbench-heading svg {
          flex-shrink: 0;
          color: var(--qa-cyan);
        }

        .qa-live {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: #b7d8d8;
          font-size: 0.66rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .qa-live-dot {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: var(--qa-green);
        }

        .qa-workbench-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          min-width: 0;
          padding: 1.25rem;
        }

        .qa-workbench-meta {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 0.75rem;
        }

        .qa-workbench-kicker {
          margin: 0 0 0.4rem;
          color: #92a8bf;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .qa-workbench-title {
          margin: 0;
          color: #fff;
          font-family: var(--qa-font-heading);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.025em;
        }

        .qa-workbench-number {
          color: var(--item-color);
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 1.7rem;
          line-height: 1;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .qa-workbench-description {
          max-width: 550px;
          margin: 0.6rem 0 0;
          color: #aebed0;
          font-size: 0.82rem;
          line-height: 1.6;
        }

        /* Compact, fixed-height schematic */
        .qa-schematic {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1fr);
  align-items: center;
  gap: 0.5rem;

  min-height: 145px;
  height: auto;

  padding: 0.5rem 0;
  overflow: visible;
}
        .qa-device {
          position: relative;
          min-width: 0;
          padding: 0.5rem;
          border: 1px solid #32465e;
          background: rgba(0,23,56,.86);
        }

        .qa-device-top {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin-bottom: 0.45rem;
          color: #93a7bd;
          font-size: 0.55rem;
          font-weight: 700;
          letter-spacing: 0.035em;
          text-transform: uppercase;
        }

        .qa-window-dots {
          display: flex;
          flex-shrink: 0;
          gap: 3px;
        }

        .qa-window-dots span {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #546a82;
        }

        .qa-device-screen {
          position: relative;
          min-height: 70px;
          padding: 0.5rem;
          border: 1px solid #2d4259;
          background: #06162d;
        }

        .qa-screen-title {
          width: 75%;
          height: 4px;
          margin-bottom: 0.4rem;
          background: #e3edf6;
          opacity: 0.8;
        }

        .qa-screen-subtitle {
          width: 48%;
          height: 3px;
          margin-bottom: 0.55rem;
          background: #7790a9;
          opacity: 0.8;
        }

        .qa-screen-row {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin-top: 0.35rem;
        }

        .qa-screen-mark {
          display: flex;
          width: 14px;
          height: 14px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(73,164,41,.45);
          color: var(--qa-green);
        }

        .qa-screen-line {
          height: 3px;
          flex: 1;
          background: #334a62;
        }

        .qa-screen-line.short {
          max-width: 40%;
        }

        .qa-device-caption {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin-top: 0.45rem;
          color: #a7b8ca;
          font-size: 0.56rem;
          line-height: 1.35;
        }

        .qa-device-caption svg {
          flex-shrink: 0;
          color: var(--item-color);
        }

        .qa-device-phone {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 95px;
        }

        .qa-phone-frame {
          width: 57px;
          height: 88px;
          padding: 4px;
          border: 1px solid #60748b;
          border-radius: 10px;
          background: #06162d;
          box-shadow: 0 10px 25px rgba(0,0,0,.2);
        }

        .qa-phone-notch {
          width: 20px;
          height: 3px;
          margin: 1px auto 5px;
          border-radius: 4px;
          background: #50657c;
        }

        .qa-phone-screen {
          height: calc(100% - 9px);
          padding: 4px;
          border: 1px solid #253d56;
          background: #0b203b;
        }

        .qa-phone-block {
          height: 12px;
          margin-bottom: 4px;
          border: 1px solid rgba(0,184,190,.35);
          background: rgba(0,184,190,.07);
        }

        .qa-phone-line {
          height: 2px;
          margin-bottom: 3px;
          background: #435a72;
        }

        .qa-phone-line.short {
          width: 58%;
        }

        .qa-phone-button {
          height: 7px;
          margin-top: 5px;
          background: var(--qa-green);
        }

        .qa-connection {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          min-width: 0;
        }

        .qa-connection-label {
          color: #829ab2;
          font-size: 0.5rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-align: center;
        }

        .qa-connection-line {
          position: relative;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, var(--qa-green), var(--qa-cyan));
        }

        .qa-connection-line::after {
          position: absolute;
          top: -3px;
          right: 0;
          width: 7px;
          height: 7px;
          border-top: 1px solid var(--qa-cyan);
          border-right: 1px solid var(--qa-cyan);
          content: "";
          transform: rotate(45deg);
        }

        .qa-connection-node {
          display: flex;
          width: 30px;
          height: 30px;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(0,184,190,.35);
          background: #08213b;
          color: var(--qa-cyan);
        }

        .qa-connection-node svg {
          width: 15px;
          height: 15px;
        }

        /* Execution stages */
        .qa-execution {
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,.13);
        }

        .qa-execution-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .qa-execution-label {
          margin: 0;
          color: #91a6bc;
          font-size: 0.64rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .qa-execution-focus {
          color: #c7d6e5;
          font-size: 0.63rem;
          text-align: right;
        }

        .qa-rail {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.4rem;
        }

        .qa-rail-stage {
          min-width: 0;
        }

        .qa-rail-line {
          height: 3px;
          margin-bottom: 0.55rem;
          background: #33475e;
        }

        .qa-rail-stage.is-active .qa-rail-line {
          background: var(--item-color);
        }

        .qa-rail-name {
          display: block;
          overflow-wrap: anywhere;
          color: #9aadc1;
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.035em;
        }

        .qa-rail-stage.is-active .qa-rail-name {
          color: #fff;
        }

        .qa-rail-description {
          display: block;
          margin-top: 0.25rem;
          color: #7f94ab;
          font-size: 0.57rem;
          line-height: 1.4;
        }

        /* Validation footer */
        .qa-validation {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 0.8rem;
          margin-top: 1rem;
        }

        .qa-validation-item {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          min-width: 0;
        }

        .qa-validation-icon {
          display: flex;
          width: 27px;
          height: 27px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255,255,255,.14);
          color: var(--item-color);
        }

        .qa-validation-copy {
          min-width: 0;
        }

        .qa-validation-title {
          display: block;
          color: #e0e9f2;
          font-size: 0.66rem;
          line-height: 1.45;
          font-weight: 700;
        }

        .qa-validation-detail {
          display: block;
          margin-top: 0.15rem;
          color: #8fa3b8;
          font-size: 0.59rem;
          line-height: 1.4;
        }

        .qa-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
          margin-top: 1.8rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e5eaf0;
        }

        .qa-bottom-copy {
          max-width: 680px;
          margin: 0;
          color: var(--text-secondary, #334155);
          font-size: 0.89rem;
          line-height: 1.7;
        }

        .qa-bottom-copy strong {
          color: var(--brand-navy-950, #000c22);
          font-weight: 700;
        }

        .qa-bottom-link {
          display: inline-flex;
          flex-shrink: 0;
          align-items: center;
          gap: 0.65rem;
          color: var(--qa-green);
          font-size: 15.2px;
          font-weight: 700;
          line-height: 1;
          letter-spacing: 0.01em;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .qa-bottom-link:hover {
          color: #347d1b;
        }

        .qa-bottom-link svg {
          transition: transform 0.2s ease;
        }

        .qa-bottom-link:hover svg {
          transform: translateX(4px);
        }

        @media (max-width: 1000px) and (min-width: 761px) {
          .qa-workspace {
            gap: 1.25rem;
          }

          .qa-index-item {
            grid-template-columns: 24px 26px minmax(0, 1fr) 15px;
            gap: 0.45rem;
          }

          .qa-index-title {
            font-size: 0.82rem;
          }

          .qa-workbench-body {
            padding: 1rem;
          }

          .qa-schematic {
            grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
            gap: 0.3rem;
          }

          .qa-device {
            padding: 0.35rem;
          }

          .qa-device-top {
            font-size: 0.48rem;
          }

          .qa-device-caption {
            font-size: 0.49rem;
          }
        }

        @media (max-width: 760px) {
          .qa-workspace {
            grid-template-columns: minmax(0, 1fr);
            align-items: start;
          }

          .qa-index,
          .qa-workbench {
            height: auto;
          }

          .qa-workbench {
            min-height: 0;
          }

          .qa-workbench-body {
            padding: 1.25rem;
          }

          .qa-schematic {
            height: 135px;
            min-height: 135px;
            max-height: 135px;
          }

          .qa-index-item {
            grid-template-columns: 29px 32px minmax(0, 1fr) 18px;
          }

          .qa-index-title {
            font-size: 0.925rem;
          }
        }

        @media (max-width: 480px) {
          .qa-container {
            padding: 0 1.1rem;
          }

          .qa-workbench-header {
            padding: 0.8rem 0.9rem;
          }

          .qa-workbench-heading {
            font-size: 0.59rem;
          }

          .qa-live {
            font-size: 0.57rem;
          }

          .qa-workbench-body {
            padding: 1rem;
          }

          .qa-schematic {
            grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
            height: 125px;
            min-height: 125px;
            max-height: 125px;
            gap: 0.25rem;
          }

          .qa-device-top {
            font-size: 0.46rem;
          }

          .qa-device-caption {
            font-size: 0.48rem;
          }

          .qa-device-screen {
            min-height: 60px;
          }

          .qa-device-phone {
            min-height: 80px;
          }

          .qa-phone-frame {
            width: 49px;
            height: 75px;
          }

          .qa-connection-label {
            font-size: 0.44rem;
          }

          .qa-connection-node {
            width: 25px;
            height: 25px;
          }

          .qa-execution-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 0.35rem;
          }

          .qa-execution-focus {
            text-align: left;
          }

          .qa-rail {
            gap: 0.3rem;
          }

          .qa-rail-name {
            font-size: 0.52rem;
          }

          .qa-rail-description {
            font-size: 0.52rem;
          }

          .qa-validation {
            gap: 0.6rem;
          }

          .qa-validation-title {
            font-size: 0.61rem;
          }

          .qa-validation-detail {
            font-size: 0.55rem;
          }

          .qa-bottom {
            align-items: flex-start;
            flex-direction: column;
          }

          .qa-bottom-link {
            white-space: normal;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .qa-capabilities *,
          .qa-capabilities *::before,
          .qa-capabilities *::after {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="qa-container">
        <header className="qa-section-header">
          <div className="badge-pill" style={{ marginBottom: '1.2rem' }}>
            <Smartphone size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2 id="qa-capabilities-title" className="qa-heading">
            Test applications across{' '}
            <span className="qa-heading-accent">
              real user environments
            </span>
          </h2>

          <p className="qa-intro">
            Validate applications across devices, platforms, networks, and
            integrations. Identify critical issues early and build confidence
            in every release.
          </p>
        </header>

        <div className="qa-workspace">
          <nav className="qa-index" aria-label="Testing capabilities">
            <div className="qa-index-header">
              <p className="qa-index-label">Explore capabilities</p>
              <span className="qa-index-count">08 capabilities</span>
            </div>

            <ol className="qa-index-list">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                const isActive = index === activeIndex;

                return (
                  <li key={capability.number}>
                    <button
                      type="button"
                      className={`qa-index-item ${isActive ? 'is-active' : ''}`}
                      style={
                        {
                          '--item-color': capability.color,
                        } as React.CSSProperties
                      }
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                    >
                      <span className="qa-index-number">
                        {capability.number}
                      </span>

                      <span className="qa-index-icon">
                        <Icon size={20} strokeWidth={1.8} />
                      </span>

                      <span className="qa-index-title">
                        {capability.title}
                      </span>

                      <ArrowUpRight
                        className="qa-index-arrow"
                        size={16}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div
            className="qa-workbench"
            style={
              {
                '--item-color': active.color,
              } as React.CSSProperties
            }
          >
            <div className="qa-workbench-header">
              <div className="qa-workbench-heading">
                <Activity size={15} aria-hidden="true" />
                <span>QA test environment</span>
              </div>

              <div className="qa-live">
                <span className="qa-live-dot" />
                <span>Validation workflow</span>
              </div>
            </div>

            <div className="qa-workbench-body">
              <div className="qa-workbench-meta">
                <div>
                  <p className="qa-workbench-kicker">
                    Selected capability/{active.chip}
                  </p>

                  <h3 className="qa-workbench-title">
                    {active.title}
                  </h3>

                  <p className="qa-workbench-description">
                    {active.description}
                  </p>
                </div>

                <span className="qa-workbench-number">
                  {active.number}
                </span>
              </div>

              <div
                className="qa-schematic"
                aria-label="Illustration of web, mobile, and API testing environments"
              >
                <div className="qa-device">
                  <div className="qa-device-top">
                    <span>Web environment</span>
                  </div>

                  <div className="qa-device-screen">
                    <div className="qa-screen-title" />


                    {[0].map((item) => (
                      <div className="qa-screen-row" key={item}>
                        <span className="qa-screen-mark">
                          <Check size={9} />
                        </span>
                        <span className="qa-screen-line" />
                        <span className="qa-screen-line short" />
                      </div>
                    ))}
                  </div>

                  <div className="qa-device-caption">
                    <Monitor size={11} />
                    <span>Browser and UI checks</span>
                  </div>
                </div>

                <div className="qa-connection">
                  <span className="qa-connection-label">API</span>
                  <div className="qa-connection-line" />

                  <div className="qa-connection-node">
                    <Code2 />
                  </div>

                  <div className="qa-connection-line" />
                  <span className="qa-connection-label">DATA</span>
                </div>

                <div className="qa-device">
                  <div className="qa-device-top">
                    <Smartphone size={11} />
                    <span>Mobile environment</span>
                  </div>

                  <div className="qa-device-phone">
                    <div className="qa-phone-frame">
                      <div className="qa-phone-notch" />

                      <div className="qa-phone-screen">
                        <div className="qa-phone-block" />
                        <div className="qa-phone-line" />
                        <div className="qa-phone-line short" />
                        <div className="qa-phone-line" />
                        <div className="qa-phone-button" />
                      </div>
                    </div>
                  </div>

                  <div className="qa-device-caption">
                    <Radio size={11} />
                    <span>Device and interaction checks</span>
                  </div>
                </div>
              </div>

              <div className="qa-execution">
                <div className="qa-execution-header">
                  <p className="qa-execution-label">
                    Validation workflow
                  </p>

                  <span className="qa-execution-focus">
                    {active.focus}
                  </span>
                </div>

                <div className="qa-rail">
                  {active.stages.map((stage, index) => (
                    <div
                      className={`qa-rail-stage ${index === 0 ? 'is-active' : ''}`}
                      key={`${active.number}-${stage}`}
                    >
                      <div className="qa-rail-line" />

                      <span className="qa-rail-name">{stage}</span>

                      <span className="qa-rail-description">
                        {stageDescriptions[stage] || 'Validation stage'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="qa-validation">
                <div className="qa-validation-item">
                  <span className="qa-validation-icon">
                    <CircleCheck size={16} />
                  </span>

                  <span className="qa-validation-copy">
                    <span className="qa-validation-title">
                      Defined test coverage
                    </span>
                    <span className="qa-validation-detail">
                      Aligned with application requirements
                    </span>
                  </span>
                </div>

                <div className="qa-validation-item">
                  <span className="qa-validation-icon">
                    <RefreshCw size={15} />
                  </span>

                  <span className="qa-validation-copy">
                    <span className="qa-validation-title">
                      Repeatable verification
                    </span>
                    <span className="qa-validation-detail">
                      Results documented for review
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="qa-bottom">
          <p className="qa-bottom-copy">
            <strong>Quality built into delivery.</strong>{' '}
            Testing coverage is aligned with your application, risk profile,
            supported environments, and release requirements.
          </p>

          <a
            href={getAppUrl('/services/qa-quality-engineering')}
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) {
                onNavigate('/services/qa-quality-engineering');
              } else {
                window.location.href = getAppUrl('/services/qa-quality-engineering');
              }
            }}
            className="qa-bottom-link"
          >
            Explore quality engineering
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
