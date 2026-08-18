
import React from 'react';
import type { Issue, Scheme, DiscussionPost, Notice, VillageStats, QuizQuestion, ShikshaPost, GyanGangaResource } from './types';
import { IssueCategory, IssueStatus, IssuePriority } from './types';

export const ElectricityIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
);
export const WaterIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"></path><path d="M12 12c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" opacity=".4"></path></svg>
);
export const HospitalIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 8v8m8-8v8M1 12h22M12 1v22"></path></svg>
);
export const SchoolIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422A12.083 12.083 0 0122 12c0 6.627-5.373 12-12 12S-2 18.627-2 12c0-4.237 2.16-7.93 5.4-9.975L12 14z" opacity=".4"></path></svg>
);
export const RoadsIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v16h16V4H4zm2 2h2v2H6V6zm4 0h2v2h-2V6zm4 0h2v2h-2V6zM6 10h2v2H6v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8 4h2v2H6v-2zm4 0h2v2h-2v-2z"></path></svg>
);
export const OtherIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4c0-1.166.46-2.213 1.228-3z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12v.01"></path></svg>
);

export const BookOpenIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
    </svg>
);
export const VideoCameraIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M23 7l-7 5 7 5V7z"></path>
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
    </svg>
);
export const DesktopComputerIcon = ({ className = 'w-10 h-10' }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
);

export const MOCK_ISSUES: Issue[] = [
    { id: 1, ticket: 'TKT001', category: IssueCategory.WATER, title: 'Broken hand pump in village square', description: 'The main hand pump has been broken for 3 days. We are facing a severe water shortage.', status: IssueStatus.PENDING, priority: IssuePriority.HIGH, upvotes: 25, location: { x: 30, y: 40 }, village: 'Rampur', submittedBy: 'Ramesh Kumar', date: '2023-10-26'},
    { id: 2, ticket: 'TKT002', category: IssueCategory.ELECTRICITY, title: 'Frequent power cuts', description: 'We are experiencing power cuts for more than 8 hours daily. It affects studies and farm work.', status: IssueStatus.IN_PROGRESS, priority: IssuePriority.MEDIUM, upvotes: 18, location: { x: 70, y: 60 }, village: 'Sitapur', submittedBy: 'Sita Devi', date: '2023-10-25'},
    { id: 3, ticket: 'TKT003', category: IssueCategory.HOSPITAL, title: 'No doctor at primary health center', description: 'The doctor has been absent for a week. Patients are forced to travel to the city.', status: IssueStatus.PENDING, priority: IssuePriority.HIGH, upvotes: 32, location: { x: 25, y: 45 }, village: 'Rampur', submittedBy: 'Gopal Singh', date: '2023-10-24'},
    { id: 4, ticket: 'TKT004', category: IssueCategory.SCHOOL, title: 'Leaking roof in primary school', description: 'The school roof leaks during rain, making it difficult for children to study.', status: IssueStatus.RESOLVED, priority: IssuePriority.MEDIUM, upvotes: 15, location: { x: 80, y: 20 }, village: 'Mohanpur', submittedBy: 'Anita Sharma', date: '2023-10-20'},
    { id: 5, ticket: 'TKT005', category: IssueCategory.ROADS, title: 'Potholes on main village road', description: 'The main road connecting to the highway is full of potholes, causing accidents.', status: IssueStatus.IN_PROGRESS, priority: IssuePriority.LOW, upvotes: 22, location: { x: 75, y: 55 }, village: 'Sitapur', submittedBy: 'Vikram Yadav', date: '2023-10-22'},
];

export const MOCK_SCHEMES: Scheme[] = [
  {
    id: 1,
    title: 'PM Awas Yojana',
    description: 'Get financial help to build your own house. This scheme is for families who do not own a house.',
    icon: <SchoolIcon className="w-8 h-8 text-brand-green"/>,
    keywords: ['house', 'ghar', 'awas', 'home', 'build'],
    details: 'Pradhan Mantri Awas Yojana (PMAY) is an initiative by the Government of India in which affordable housing will be provided to the urban poor with a target of building 20 million affordable houses by 31 March 2022. It has two components: Pradhan Mantri Awas Yojana (Urban) (PMAY-U) for the urban poor and Pradhan Mantri Awas Yojana (Gramin) (PMAY-G) for the rural poor.',
    url: 'https://pmay-urban.gov.in/',
    about: 'Pradhan Mantri Awas Yojana (PMAY) is a government housing initiative that supports eligible families in obtaining better housing through financial assistance. The scheme is aimed at helping the Economically Weaker Section (EWS), Low Income Group (LIG), and Middle Income Group (MIG) build or enhance their homes.',
    benefits: [
      'Financial assistance for individual families to construct or enhance their homes (Beneficiary Led Construction)',
      'Interest subsidies on home loans for eligible beneficiaries (Credit Linked Subsidy Scheme)',
      'Assistance for affordable housing in partnership with public and private sectors',
      'Affordable rental housing complexes for urban migrants and poor'
    ],
    eligibility: [
      'Applicant must belong to EWS (income up to ₹3 lakh), LIG (income ₹3-6 lakh), or MIG (income up to ₹9 lakh).',
      'The beneficiary family (husband, wife, unmarried children) must not own a pucca house anywhere in India.',
      'The applicant must not have availed benefits from any other central/state government housing scheme in the last 20 years.'
    ],
    documents: {
      mandatory: [
        'Aadhaar Card or Aadhaar Virtual ID',
        'Bank Account Details',
        'Self-declaration or undertaking confirming no ownership of a pucca house'
      ],
      optional: [
        'Proof of Income (to verify EWS/LIG/MIG status)',
        'Ownership proof of land (for construction-related verticals)'
      ]
    },
    applicationProcess: [
      'Visit the official PMAY portal (pmay-urban.gov.in) or your nearest Common Service Centre (CSC) or Urban Local Body (ULB) office.',
      'Check your eligibility and keep the required documents ready.',
      'Fill out the online or physical application form under the relevant vertical (e.g., BLC, ISS).',
      'Submit the application along with the required documents.',
      'Save the application/reference number for future tracking.'
    ],
    currentStatus: 'Currently active under PMAY-Urban 2.0. Eligibility and application rules are subject to the latest government guidelines.'
  },
  {
    id: 2,
    title: 'Jal Jeevan Mission',
    description: 'Ensuring every rural household gets clean tap water. Report water problems to get them fixed under this mission.',
    icon: <WaterIcon className="w-8 h-8 text-blue-500"/>,
    keywords: ['water', 'pani', 'jal', 'tap', 'pipe', 'shortage', 'pump'],
    details: 'Jal Jeevan Mission, is envisioned to provide safe and adequate drinking water through individual household tap connections by 2024 to all households in rural India. The programme will also implement source sustainability measures as mandatory elements, such as recharge and reuse through grey water management, water conservation, rain water harvesting.',
    url: 'https://jaljeevanmission.gov.in/',
    about: 'Jal Jeevan Mission (JJM) is a Government of India initiative aimed at providing safe and adequate drinking water through individual Functional Household Tap Connections (FHTCs) to all households in rural India. It focuses on water conservation, sustainability, and community participation.',
    benefits: [
      'Provision of a functional tap connection providing water in adequate quantity and prescribed quality',
      'Support for the creation of local water supply infrastructure',
      'Promotion of source sustainability measures like rainwater harvesting and greywater management'
    ],
    eligibility: [
      'The mission is applicable to all households in rural India.',
      'Priority is given to quality-affected areas, drought-prone villages, and specific public institutions (schools, health centers).'
    ],
    documents: {
      mandatory: [
        'Proof of Identity (Aadhaar Card, Voter ID, etc.)',
        'Proof of Residence'
      ],
      optional: []
    },
    applicationProcess: [
      'For the primary household tap connection, individual applications are generally not required as the scheme is implemented by State Governments comprehensively.',
      'Contact your local Gram Panchayat office, Block Development Office (BDO), or the local Public Health Engineering Department (PHED) to inquire about the implementation status in your village.',
      'Participate in community planning and provide the required local contributions (cash, kind, or labour) if applicable.'
    ],
    currentStatus: 'Currently active. The mission is being implemented progressively across rural India.'
  },
  {
    id: 3,
    title: 'Education Scholarships',
    description: 'Financial support for students from poor families to continue their education from school to college.',
    icon: <SchoolIcon className="w-8 h-8 text-purple-500"/>,
    keywords: ['school', 'college', 'education', 'scholarship', 'study', 'fees'],
    details: 'The National Scholarship Portal is a one-stop solution through which various services starting from student application, receipt, processing, sanction and disbursal of various scholarships to Students are enabled. This is a Government of India initiative to provide a common platform for Central Government, State Government and UGC scholarships.',
    url: 'https://scholarships.gov.in/',
    about: 'The National Scholarship Portal (NSP) is a centralized government platform for the application, processing, and disbursal of various central and state-level scholarship schemes. It provides financial support to students from economically weaker sections to pursue their education.',
    benefits: [
      'Financial assistance in the form of monthly stipends or annual grants',
      'Direct Benefit Transfer (DBT) of scholarship amounts to the student\'s bank account',
      'Single integrated platform for multiple government scholarship schemes'
    ],
    eligibility: [
      'Student must be enrolled in a recognized full-time course at a valid institution (often requiring an AISHE code).',
      'Student must meet the specific family income caps and merit-based criteria (e.g., minimum percentage marks) of the chosen scheme.',
      'A student is generally eligible to receive only one scholarship at a time.'
    ],
    documents: {
      mandatory: [
        'Aadhaar Card (or Aadhaar Enrolment ID for OTR)',
        'Educational Certificates/Mark Sheets (from Class IX onwards)',
        'Admission Letter or Proof of Enrollment',
        'Bank Account Details (linked to Aadhaar for Direct Benefit Transfer)',
        'Income Certificate (issued by a competent authority)'
      ],
      optional: [
        'Category/Caste Certificate (if applicable)',
        'Disability Certificate (if applicable)'
      ]
    },
    applicationProcess: [
      'Visit the official National Scholarship Portal (scholarships.gov.in) or use the UMANG Mobile App.',
      'Generate a unique 14-digit One Time Registration (OTR) number using your Aadhaar.',
      'Use the Scholarship Eligibility Checker on the portal to find eligible schemes.',
      'Register on the portal, complete the e-KYC process, and fill out the application form.',
      'Upload the necessary documents and submit the application. Track status using your application ID.'
    ],
    currentStatus: 'Currently active. Deadlines and specific requirements vary by scholarship scheme.'
  },
  {
    id: 4,
    title: 'Saubhagya Yojana',
    description: 'Provides free or low-cost electricity connections to all households. Helps in lighting up every home.',
    icon: <ElectricityIcon className="w-8 h-8 text-yellow-500"/>,
    keywords: ['electricity', 'power', 'bijli', 'light', 'connection', 'cuts'],
    details: 'Pradhan Mantri Sahaj Bijli Har Ghar Yojana – ‘Saubhagya’ is a scheme to ensure electrification of all willing households in the country in rural as well as urban areas. The objective of the scheme is to provide energy access to all by last mile connectivity and electricity connections to all remaining un-electrified households.',
    url: 'https://powermin.gov.in/',
    about: 'Pradhan Mantri Sahaj Bijli Har Ghar Yojana (SAUBHAGYA) is a Government of India initiative launched to achieve universal household electrification by providing electricity connections to all un-electrified households in rural areas and economically poor households in urban areas.',
    benefits: [
      'Provision of free metered electricity connections for economically poor households',
      'For other households, a nominal charge of ₹500 is collected in 10 monthly installments through electricity bills',
      'Provision of standalone solar-based systems for households in remote or inaccessible areas'
    ],
    eligibility: [
      'In rural areas, all un-electrified households are eligible.',
      'In urban areas, only economically poor, un-electrified households are eligible for the benefits.'
    ],
    documents: {
      mandatory: [
        'Proof of Identity (e.g., Aadhaar card, Voter ID)',
        'Proof of Residence or Ownership for the household premises',
        'Application Form (provided during registration or by local office)'
      ],
      optional: []
    },
    applicationProcess: [
      'Inquire at your local electricity department office, DISCOM office, or Gram Panchayat about the current enrollment process.',
      'Beneficiaries are often identified through field surveys and camps organized at the village or cluster level.',
      'Submit the required identity and residence documents to the designated officials.',
      'Once verified, the electricity connection or solar-based system will be installed at your premises.'
    ],
    currentStatus: 'The scheme was primarily active to achieve universal electrification targets. Please verify current enrollment availability with your local electricity board.'
  },
  {
    id: 5,
    title: 'Ayushman Bharat',
    description: 'Health insurance scheme providing up to ₹5 lakh per family per year for hospitalization.',
    icon: <HospitalIcon className="w-8 h-8 text-red-500"/>,
    keywords: ['hospital', 'health', 'doctor', 'treatment', 'medicine', 'illness'],
    details: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) is a national public health insurance fund of the Government of India that aims to provide free access to health insurance coverage for low income earners in the country. It provides a cover of ₹5 lakh per family per year for secondary and tertiary care hospitalization.',
    url: 'https://mera.pmjay.gov.in/',
    about: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) is an entitlement-based scheme that provides health coverage to poor and vulnerable families. It ensures cashless and paperless access to healthcare services at empaneled public and private hospitals.',
    benefits: [
      'Health coverage of up to ₹5 lakh per family per year for secondary and tertiary care hospitalization',
      'Cashless and paperless access to services at public and empaneled private hospitals',
      'Coverage includes pre-existing diseases, medical examinations, treatments, ICU/room charges, and pre/post-hospitalization costs',
      'No cap on family size or age for coverage'
    ],
    eligibility: [
      'Eligibility is primarily based on the Socio-Economic Caste Census (SECC) 2011 data for poor and vulnerable families in rural and urban areas.',
      'All individuals aged 70 and above are eligible for coverage, regardless of their income.'
    ],
    documents: {
      mandatory: [
        'Aadhaar Card (highly recommended for identification and mandatory for subsequent treatments)'
      ],
      optional: [
        'Ration Card',
        'Marriage Certificate or other proof of family status (when adding family members)'
      ]
    },
    applicationProcess: [
      'There is no traditional enrollment process. Check your eligibility online by visiting the official portal (mera.pmjay.gov.in).',
      'If eligible, visit any empaneled public or private hospital when treatment is needed.',
      'Contact the "Ayushman Mitra" desk at the hospital for assistance with verification and document handling.',
      'Submit your Aadhaar or relevant identification to generate your Ayushman card and access cashless treatment.',
      'For further assistance, call the national toll-free helpline number 14555.'
    ],
    currentStatus: 'Currently active. Senior citizens aged 70 and above have recently been included in the scheme regardless of income.'
  }
];

export const MOCK_POSTS: DiscussionPost[] = [
    { id: 1, author: 'Sunita Devi', avatar: `https://picsum.photos/id/237/100/100`, title: 'Success Story: Community well cleaning', content: 'With everyone\'s effort, we cleaned the old well near the temple. Now we have another source of clean water. Thank you to everyone who helped!', timestamp: '2 days ago', replies: [{author: 'Ramesh', avatar: `https://picsum.photos/id/238/100/100`, content: 'Great work Sunita ji!'}] },
    { id: 2, author: 'Vikram Singh', avatar: `https://picsum.photos/id/239/100/100`, title: 'Idea for evening classes for children', content: 'I am a retired teacher and I can volunteer to teach children in the evenings. We can use the Panchayat office. What do you all think?', timestamp: '5 days ago', replies: [{author: 'Sarpanch ji', avatar: `https://picsum.photos/id/240/100/100`, content: 'Excellent idea Vikram ji. We support this.'}, {author: 'Asha', avatar: `https://picsum.photos/id/241/100/100`, content: 'My children will definitely come.'}] },
];

export const MOCK_NOTICES: Notice[] = [
    { id: 1, title: 'Free Health Check-up Camp', content: 'A free health camp will be organized by the District Hospital. Special focus on pediatric and maternal health.', date: '25 August 2026', time: '10:00 AM – 2:00 PM', location: 'Community Hall, Rampur', authority: 'District Health Officer', category: 'Health', isImportant: true },
    { id: 2, title: 'Aadhar Card Update Camp', content: 'Special camp to update Aadhar card details. Please bring your original documents and current phone number.', date: '10 September 2026', time: '09:00 AM – 4:00 PM', location: 'Panchayat Office, Sitapur', authority: 'Panchayat Office', category: 'Government' },
    { id: 3, title: 'Primary School Admission Open', content: 'Admissions for the new session in the primary school are now open. Last date to apply is 20th September.', date: '1 September 2026', authority: 'School Headmaster', category: 'Education', sourceUrl: 'https://education.gov.in' },
    { id: 4, title: 'Job Fair (Rozgar Mela)', content: 'Several local and state companies are hiring for various positions. Minimum qualification: 10th pass.', date: '15 September 2026', time: '10:00 AM – 5:00 PM', location: 'District Ground', authority: 'Employment Exchange', category: 'Employment', isImportant: true, sourceUrl: 'https://ncs.gov.in' },
    { id: 5, title: 'PM Kisan Samman Nidhi Update', content: 'Farmers are requested to complete their eKYC before the end of the month to receive the next installment.', date: '20 August 2026', authority: 'Agriculture Department', category: 'Agriculture', sourceUrl: 'https://pmkisan.gov.in' },
    { id: 6, title: 'Village Cleanliness Drive', content: 'Join hands to clean our village streets and local water bodies. Cleaning equipment will be provided.', date: '28 August 2026', time: '08:00 AM – 12:00 PM', location: 'Village Square', authority: 'Gram Panchayat', category: 'Events' }
];

export const MOCK_VILLAGES: VillageStats[] = [
    { id: 1, name: 'Mohanpur', resolvedIssues: 15, pendingIssues: 2, totalIssues: 17, rank: 1 },
    { id: 2, name: 'Rampur', resolvedIssues: 12, pendingIssues: 5, totalIssues: 17, rank: 2 },
    { id: 3, name: 'Sitapur', resolvedIssues: 10, pendingIssues: 8, totalIssues: 18, rank: 3 },
    { id: 4, name: 'Devgarh', resolvedIssues: 8, pendingIssues: 7, totalIssues: 15, rank: 4 },
];

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
    { id: 1, question: 'What is the capital of India?', options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], correctAnswer: 'New Delhi' },
    { id: 2, question: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctAnswer: 'Mars' },
    { id: 3, question: 'Who wrote the Indian National Anthem?', options: ['Rabindranath Tagore', 'Mahatma Gandhi', 'Sardar Patel', 'Jawaharlal Nehru'], correctAnswer: 'Rabindranath Tagore' },
    { id: 4, question: 'Which is the largest river in India?', options: ['Godavari', 'Yamuna', 'Ganga', 'Brahmaputra'], correctAnswer: 'Ganga' },
    { id: 5, question: 'How many states are there in India?', options: ['27', '28', '29', '30'], correctAnswer: '28' },
    { id: 6, question: 'Who was the first Prime Minister of India?', options: ['Lal Bahadur Shastri', 'Jawaharlal Nehru', 'Indira Gandhi', 'Morarji Desai'], correctAnswer: 'Jawaharlal Nehru' },
    { id: 7, question: 'What is the national animal of India?', options: ['Lion', 'Elephant', 'Tiger', 'Leopard'], correctAnswer: 'Tiger' },
    { id: 8, question: 'Which festival is known as the Festival of Colors?', options: ['Diwali', 'Holi', 'Dussehra', 'Navratri'], correctAnswer: 'Holi' },
    { id: 9, question: 'What is the minimum voting age in India?', options: ['16 Years', '18 Years', '21 Years', '25 Years'], correctAnswer: '18 Years' },
    { id: 10, question: 'Which is the highest civilian award in India?', options: ['Padma Vibhushan', 'Padma Bhushan', 'Bharat Ratna', 'Param Vir Chakra'], correctAnswer: 'Bharat Ratna' }
];

export const MOCK_SHIKSHA_POSTS: ShikshaPost[] = [
    { 
        id: 1, 
        author: 'Riya Sharma', 
        avatar: `https://picsum.photos/id/1011/100/100`, 
        question: 'Can someone explain the water cycle in simple terms?',
        tag: 'Science',
        answers: [
            { author: 'Vikram Singh (Mentor)', avatar: `https://picsum.photos/id/239/100/100`, content: 'Of course, Riya! The sun heats up water in rivers, it turns to vapour (evaporation), forms clouds (condensation), and then falls back as rain (precipitation). That\'s the basic cycle!' }
        ]
    },
    { 
        id: 2, 
        author: 'Amit', 
        avatar: `https://picsum.photos/id/1012/100/100`, 
        question: 'Are there any free online courses for learning basic computer skills?',
        answers: [
            { author: 'Sarpanch ji', avatar: `https://picsum.photos/id/240/100/100`, content: 'Yes, the SWAYAM portal by the government has many free courses. You should check it out.' },
            { author: 'Sunita Devi', avatar: `https://picsum.photos/id/237/100/100`, content: 'I heard the Panchayat office is planning to start a basic computer class soon. You can ask there.' }
        ]
    }
];

export const MOCK_GYAN_GANGA_RESOURCES: GyanGangaResource[] = [
    {
        id: 1,
        title: 'NCERT Textbooks',
        description: 'Access all official school textbooks from Class 1 to 12 for free.',
        icon: 'BookOpenIcon',
        url: 'https://ncert.nic.in/'
    },
    {
        id: 2,
        title: 'DIKSHA Portal',
        description: 'Government\'s digital platform for school education with e-books and video lessons.',
        icon: 'VideoCameraIcon',
        url: 'https://diksha.gov.in/'
    },
    {
        id: 3,
        title: 'Swayam Prabha',
        description: 'Watch high-quality educational programs on 34 DTH channels.',
        icon: 'DesktopComputerIcon',
        url: 'https://swayamprabha.gov.in/'
    }
];