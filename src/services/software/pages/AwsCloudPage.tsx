import React, { useEffect } from 'react';
import {
  AwsHero,
  AwsCapabilities,
  AwsOperations,
  AwsFaq,
  AwsCta
} from '../components/aws-cloud';

interface AwsCloudPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const AwsCloudPage: React.FC<AwsCloudPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = "AWS Cloud Services & DevOps | HexaLearn";
  }, []);

  const handleStartProject = () => {
    if (onOpenConsultation) {
      onOpenConsultation('AWS Cloud Services & DevOps Consultation');
    } else if (onNavigate) {
      onNavigate('/contact');
    }
  };

  return (
    <div
      className="aws-cloud-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* SECTION 01 — HERO */}
      <AwsHero
        onNavigate={onNavigate}
        onStartProject={handleStartProject}
        onExploreCapabilities={() => {
          const el = document.getElementById('section-capabilities');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* SECTION 02 — CLOUD & DEVOPS CAPABILITIES: WHAT WE BUILD */}
      <AwsCapabilities />

      {/* SECTION 03 — CLOUD OPERATIONS: SECURE & RELIABLE */}
      <AwsOperations />

      {/* SECTION 04 — FAQS */}
      <AwsFaq />

      {/* SECTION 05 — CTA */}
      <AwsCta onStartProject={handleStartProject} />
    </div>
  );
};
