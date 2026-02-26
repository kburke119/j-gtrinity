declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
  }
}

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

export const pageview = (url: string) => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

export const event = (action: string, params?: Record<string, any>) => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', action, params);
  }
};

export const trackContactFormSubmission = () => {
  event('contact_form_submit', {
    event_category: 'engagement',
    event_label: 'Contact Form',
  });
};

export const trackConsultationRequest = () => {
  event('consultation_request', {
    event_category: 'conversion',
    event_label: 'Schedule Consultation CTA',
  });
};

export const trackEmploymentApplicationClick = () => {
  event('employment_application_click', {
    event_category: 'conversion',
    event_label: 'Apply for Employment CTA',
  });
};

export const trackPDFDownload = () => {
  event('pdf_download', {
    event_category: 'engagement',
    event_label: 'Employment Application PDF',
  });
};

export const trackPhoneClick = () => {
  event('phone_click', {
    event_category: 'engagement',
    event_label: 'Phone Number Click',
  });
};

export const trackEmailClick = () => {
  event('email_click', {
    event_category: 'engagement',
    event_label: 'Email Click',
  });
};

export const trackFAQExpand = (question: string) => {
  event('faq_expand', {
    event_category: 'engagement',
    event_label: question,
  });
};
