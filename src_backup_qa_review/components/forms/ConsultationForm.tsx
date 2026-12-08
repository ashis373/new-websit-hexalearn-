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
  isModal = false
}) => {
  // Determine appropriate formKey based on initialDepartment if not explicitly supplied
  let computedFormKey: FormKey = formKey;
  if (formKey === 'GENERAL_INQUIRY') {
    const deptLower = (initialDepartment || '').toLowerCase();
    if (deptLower.includes('elearning') || deptLower.includes('learning')) {
      computedFormKey = 'ELEARNING_INQUIRY';
    } else if (deptLower.includes('software') || deptLower.includes('engineering') || deptLower.includes('tech')) {
      computedFormKey = 'SOFTWARE_INQUIRY';
    } else if (deptLower.includes('strategic') || deptLower.includes('executive') || deptLower.includes('partner') || deptLower.includes('challenge')) {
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
