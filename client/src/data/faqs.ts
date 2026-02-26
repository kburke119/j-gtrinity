export interface Faq {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export const faqs: Faq[] = [
  {
    id: 1,
    question: "What is the Personal Preference Program (PPP)?",
    answer: "The Personal Preference Program (PPP) is a New Jersey Medicaid program that allows adults with special needs to have more control over their home health care. You can choose your own caregiver—even a family member—and manage your care with support from J&G Trinity Care.",
    category: "PPP Basics"
  },
  {
    id: 2,
    question: "Who is eligible for the PPP program?",
    answer: "To be eligible for PPP, you must be a New Jersey resident, enrolled in Medicaid, and require assistance with activities of daily living. You must also be able to self-direct your care or have a representative who can help you.",
    category: "Eligibility"
  },
  {
    id: 3,
    question: "Can I choose a family member as my caregiver?",
    answer: "Yes! One of the great benefits of the PPP is that you can hire a family member or friend as your caregiver. However, your spouse and the parent of a minor child cannot be paid caregivers under this program.",
    category: "Caregivers"
  },
  {
    id: 4,
    question: "How do I enroll in the Personal Preference Program?",
    answer: "Contact J&G Trinity Care at (973) 508-8570 and we'll guide you through the enrollment process. We'll help you complete the necessary paperwork, verify your Medicaid eligibility, and set up your personalized care plan.",
    category: "Enrollment"
  },
  {
    id: 5,
    question: "What services are covered under PPP?",
    answer: "PPP covers personal care assistance including help with bathing, dressing, grooming, meal preparation, medication reminders, light housekeeping, and community outings. Services are tailored to your individual needs.",
    category: "Services"
  },
  {
    id: 6,
    question: "How much does the PPP program cost?",
    answer: "If you qualify for Medicaid, the PPP services are covered at no cost to you. J&G Trinity Care will help verify your eligibility and explain any potential costs during your consultation.",
    category: "Cost"
  },
  {
    id: 7,
    question: "What qualifications do your caregivers have?",
    answer: "All J&G Trinity Care caregivers undergo thorough background checks and must meet state requirements. We employ certified HHAs, CNAs, and LPNs. If you choose a family member, we provide necessary training and support.",
    category: "Caregivers"
  },
  {
    id: 8,
    question: "How quickly can services start?",
    answer: "Once approved for PPP, we can typically begin services within 1-2 weeks. The timeline depends on completing paperwork, selecting your caregiver, and setting up your care plan. We work to get you help as quickly as possible.",
    category: "Getting Started"
  }
];
