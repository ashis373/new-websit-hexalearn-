import React from 'react';
import { EnterpriseConversionForm } from './EnterpriseConversionForm';
import { FormKey } from '../../data/formTypes';

interface ConsultationFormProps {
  initialDepartment?: string;
  formKey?: FormKey;
  sourceRoute?: string;
  sourceSection?: string;
  industryContext?: string;
  serviceContext?: string;
  caseStudyId?: string;
  onSuccess?: () => void;
  isModal?: boolean;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  initialDepartment = 'Enterprise Consultation',
  formKey = 'GENERAL_INQUIRY',
  sourceRoute,
  sourceSection,
  industryContext,
  serviceContext,
  caseStudyId,
  onSuccess,
  isModal = true
}) => {
  // Determine appropriate formKey based on initialDepartment if not explicitly supplied
  let computedFormKey: FormKey = formKey;
  if (formKey === 'GENERAL_INQUIRY') {
    const deptLower = (initialDepartment || '').toLowerCase();
    if (deptLower.includes('qa') || deptLower.includes('quality') || deptLower.includes('testing')) {
      computedFormKey = 'QA_INQUIRY';
    } else if (deptLower.includes('elearning') || deptLower.includes('learning') || deptLower.includes('lxd') || deptLower.includes('course')) {
      computedFormKey = 'ELEARNING_INQUIRY';
    } else if (deptLower.includes('multimedia') || deptLower.includes('animation') || deptLower.includes('creative') || deptLower.includes('video')) {
      computedFormKey = 'MULTIMEDIA_INQUIRY';
    } else if (deptLower.includes('marketing') || deptLower.includes('growth') || deptLower.includes('seo')) {
      computedFormKey = 'DIGITAL_GROWTH_INQUIRY';
    } else if (deptLower.includes('software') || deptLower.includes('engineering') || deptLower.includes('tech') || deptLower.includes('cloud')) {
      computedFormKey = 'SOFTWARE_INQUIRY';
    } else if (deptLower.includes('strategic') || deptLower.includes('executive') || deptLower.includes('overview') || deptLower.includes('corporate') || deptLower.includes('partner') || deptLower.includes('challenge') || deptLower.includes('deck') || deptLower.includes('rfp')) {
      computedFormKey = 'STRATEGIC_CONSULTATION';
    } else if (caseStudyId) {
      computedFormKey = 'CASE_STUDY_DISCUSSION';
    } else if (serviceContext) {
      computedFormKey = 'SERVICE_SPECIFIC';
    }
  }

  return (
    <div className="consultation-form-wrapper">
      <EnterpriseConversionForm
        formKey={computedFormKey}
        initialTopic={initialDepartment}
        sourceRoute={sourceRoute}
        sourceSection={sourceSection}
        industryContext={industryContext}
        serviceContext={serviceContext}
        caseStudyId={caseStudyId}
        onSuccess={() => {
          if (onSuccess) onSuccess();
        }}
        isModal={isModal}
      />
    </div>
  );
};
