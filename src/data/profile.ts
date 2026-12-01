export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
}

export const LINKEDIN_PROFILE = {
  name: "Sowmya Shree",
  tagline: "Global mobility leader | Avid traveller ✈️ 🌍 ❄️ 🏔️ 🧭",
  headline:
    "Associate Director, Global Mobility at GSK | Operating Model Transformation & Cross-Border Strategy",
  location: "Bengaluru, Karnataka, India",
  yearsExperience: "19+ Years",
  avatarUrl: "/linkedin-avatar.svg",
  summary:
    "Accomplished Global Mobility Leader with over 19 years of end-to-end international leadership experience driving global service delivery, operating model transformation, policy reforms, and complex cross-border mobility and tax operations across pharmaceutical, healthcare, technology, manufacturing, and energy sectors.",
  travelAndCraftNote:
    "Beyond global talent strategy, I am an avid traveller who finds endless inspiration exploring new cultures, alpine landscapes, and historic cities—having journeyed across 34 countries and 95+ destinations. When I am back home in Bengaluru, I love unwinding through hands-on DIY crafts, custom home décor, and creative upcycling projects.",
  coreCompetencies: [
    "Global Mobility Strategy & Governance",
    "Operating Model Transformation",
    "Cross-Border Tax & Compliance",
    "Vendor & Cost Optimization",
    "Global Service Delivery & GCC Leadership",
    "Policy Reform & Location Strategy",
    "Agile HR Practices",
    "Six Sigma Process Excellence",
  ],
  experience: [
    {
      role: "Associate Director, Global Mobility",
      company: "GSK (GlaxoSmithKline)",
      location: "Bengaluru, India",
      period: "Current",
      highlights: [
        "Lead global mobility service delivery across regional GCC India and international teams, partnering directly with senior global leadership.",
        "Spearhead mobility policy modernization, cost-saving initiatives, vendor governance, and location strategy frameworks.",
        "Advise on complex international assignment structures, split-family relocations, and cross-border employee tax compliance.",
      ],
    },
    {
      role: "Senior Manager, Global Mobility Services",
      company: "Siemens Technology & Services",
      location: "Bengaluru, India",
      period: "Prior Leadership Tenure",
      highlights: [
        "Co-created and scaled global mobility programs across manufacturing, healthcare, energy, mobility, and technology divisions.",
        "Managed large-scale international assignment lifecycles, vendor ecosystems, and end-to-end employee relocation experiences.",
        "Drove operational standardization and cross-functional alignment across global business units.",
      ],
    },
    {
      role: "Tax Senior — Global Mobility / Expatriate Tax",
      company: "Ernst & Young (EY)",
      location: "Bengaluru, India",
      period: "Earlier Career",
      highlights: [
        "Delivered cross-border individual taxation, assignment structuring, and regulatory compliance advisory for multinational clients.",
        "Built deep technical foundations in international tax frameworks, shadow payrolls, and expatriate compliance.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "Bachelor of Commerce (B.Com)",
      institution: "Christ College, Bangalore University",
      location: "Bengaluru, India",
    },
  ] as EducationItem[],
  certifications: [
    "Certified Agile HR Practitioner",
    "Six Sigma Certified Professional",
  ],
};
