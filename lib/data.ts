export interface Campaign {
  id: number;
  title: string;
  description: string;
  story: string;
  category: string;
  country: string;
  image: string;
  raised: number;
  goal: number;
  backers: number;
  daysLeft: number;
  zakatVerified: boolean;
  featured: boolean;
  trending: boolean;
  organizer: string;
  updates: Update[];
  comments: Comment[];
}

export interface Update {
  id: number;
  date: string;
  title: string;
  content: string;
}

export interface Comment {
  id: number;
  author: string;
  date: string;
  content: string;
  amount?: number;
}

export const campaigns: Campaign[] = [
  {
    id: 1,
    title: "Emergency Relief for Gaza Families",
    description: "Provide essential food, water, and medical supplies to families affected by the crisis",
    story: `We are raising funds to provide immediate emergency relief to families in Gaza who have been displaced and are in desperate need of basic necessities.

Your donation will help provide:
• Food packages for families
• Clean drinking water
• Medical supplies and first aid
• Temporary shelter materials
• Hygiene kits

Every contribution, no matter how small, makes a real difference in someone's life. Our team on the ground is working tirelessly to ensure aid reaches those who need it most.

The situation is dire, and time is of the essence. With your support, we can bring hope and relief to thousands of families.`,
    category: "Emergency Relief",
    country: "Palestine",
    image: "/images/Campaigns copy/Priority 1/starvation_in_gaza_is_real_help_us_feed_the_oppressed_SADS 1447 (14)-700x525.png",
    raised: 145000,
    goal: 200000,
    backers: 1250,
    daysLeft: 15,
    zakatVerified: true,
    featured: true,
    trending: true,
    organizer: "Global Relief Foundation",
    updates: [
      {
        id: 1,
        date: "2024-10-10",
        title: "First Aid Shipment Delivered",
        content: "We successfully delivered the first shipment of medical supplies to local hospitals."
      },
      {
        id: 2,
        date: "2024-10-05",
        title: "Campaign Milestone Reached",
        content: "Thank you! We've reached 70% of our goal and distributed food to 500 families."
      }
    ],
    comments: [
      {
        id: 1,
        author: "Sarah Ahmed",
        date: "2024-10-12",
        content: "May Allah bless this effort. Praying for the families.",
        amount: 100
      },
      {
        id: 2,
        author: "Mohammed Ali",
        date: "2024-10-11",
        content: "Keep up the great work!",
        amount: 50
      }
    ]
  },
  {
    id: 2,
    title: "Build a Water Well in Rural Kenya",
    description: "Bring clean water to a village of 500 people who walk miles daily for water",
    story: `Access to clean water is a basic human right, yet millions around the world lack this essential resource. In rural Kenya, families walk up to 5 miles daily to fetch water from contaminated sources.

This campaign aims to build a sustainable water well that will serve 500 people in the village of Kibera. The well will include:
• Deep bore drilling (200 feet)
• Solar-powered pump system
• Water storage tank
• Distribution points
• Maintenance training for locals

The impact of this project extends beyond just water access:
• Children can attend school instead of fetching water
• Women can pursue income-generating activities
• Waterborne diseases will decrease dramatically
• Agricultural productivity will increase

This is a one-time investment that will benefit the community for decades to come.`,
    category: "Water & Sanitation",
    country: "Kenya",
    image: "/images/Campaigns copy/Priority 1/give_the_gift_of_clear_water_for_gaza_2 (10)-700x525.jpg",
    raised: 8500,
    goal: 15000,
    backers: 120,
    daysLeft: 25,
    zakatVerified: true,
    featured: false,
    trending: true,
    organizer: "Water for Life",
    updates: [
      {
        id: 1,
        date: "2024-10-08",
        title: "Site Survey Completed",
        content: "Our team completed the geological survey. The site is perfect for drilling!"
      }
    ],
    comments: [
      {
        id: 1,
        author: "Fatima Hassan",
        date: "2024-10-09",
        content: "Such an important cause. May Allah reward you all.",
        amount: 200
      }
    ]
  },
  {
    id: 3,
    title: "Orphan Education Fund - Syria",
    description: "Sponsor education for 100 orphaned children who lost their parents in the conflict",
    story: `The Syrian conflict has left hundreds of thousands of children orphaned and without access to education. These children represent the future of Syria, and education is their pathway to hope and rebuilding.

Our program provides:
• School enrollment and tuition fees
• Books, uniforms, and supplies
• Qualified teachers and mentors
• Nutritious meals during school hours
• Psychological support and counseling
• Safe learning environment

Each child's education costs just $500 per year. For the price of a coffee each day, you can change a child's entire future.

The children in our program have shown remarkable resilience. Despite everything they've been through, their eagerness to learn is inspiring. Many dream of becoming doctors, engineers, and teachers to help rebuild their country.

Your support doesn't just provide education – it provides hope, dignity, and a chance at a better future.`,
    category: "Education",
    country: "Syria",
    image: "/images/Campaigns copy/Priority 1/help_500_deaf_children_hear_for_the_first_time_photo_2025ss-02-20_00-32-28-700x525.jpg",
    raised: 32000,
    goal: 50000,
    backers: 450,
    daysLeft: 40,
    zakatVerified: true,
    featured: true,
    trending: false,
    organizer: "Hope for Syria",
    updates: [
      {
        id: 1,
        date: "2024-10-07",
        title: "School Year Started!",
        content: "60 children started their school year thanks to your generous donations!"
      }
    ],
    comments: []
  },
  {
    id: 4,
    title: "Mobile Medical Clinic for Rohingya Refugees",
    description: "Provide healthcare services to 10,000 refugees in Bangladesh camps",
    story: `The Rohingya refugee camps in Bangladesh are home to nearly a million people living in dire conditions with limited access to healthcare. Diseases spread quickly, and many suffer from preventable illnesses.

Our mobile medical clinic will provide:
• Primary healthcare services
• Maternal and child health care
• Vaccination programs
• Treatment for chronic diseases
• Emergency medical response
• Health education workshops

The clinic will operate 6 days a week, serving an estimated 10,000 refugees. Our team includes doctors, nurses, and community health workers who speak the local language.

Medical conditions we commonly treat include:
• Respiratory infections
• Malnutrition
• Skin diseases
• Waterborne illnesses
• Mental health issues

This project will save lives and improve the quality of life for thousands of vulnerable refugees.`,
    category: "Healthcare",
    country: "Bangladesh",
    image: "/images/Campaigns copy/Priority 1/help_our_poor_people_IMG-20250619-WA0011-700x525.jpg",
    raised: 45000,
    goal: 75000,
    backers: 380,
    daysLeft: 20,
    zakatVerified: true,
    featured: true,
    trending: true,
    organizer: "Doctors Without Borders",
    updates: [],
    comments: []
  },
  {
    id: 5,
    title: "Rebuild Homes After Earthquake in Turkey",
    description: "Help 50 families rebuild their homes destroyed in the devastating earthquake",
    story: `The recent earthquake in Turkey left thousands homeless and devastated entire communities. Families are living in tents, facing harsh weather conditions with winter approaching.

This campaign will help rebuild homes for 50 families who lost everything. Each home will include:
• Earthquake-resistant construction
• 2-3 bedrooms
• Kitchen and bathroom facilities
• Proper insulation
• Safe drinking water access

The cost to rebuild one home is $10,000. This includes:
• Construction materials
• Labor costs
• Permits and inspections
• Basic furniture
• Connection to utilities

Our construction partner has 20 years of experience in disaster recovery and will ensure all homes meet safety standards. Families will be involved in the rebuilding process, providing dignity and ownership.

Winter is coming, and these families urgently need shelter. Your donation will provide more than just a house – it will provide safety, warmth, and hope for the future.`,
    category: "Emergency Relief",
    country: "Turkey",
    image: "/images/Campaigns copy/Priority 2/07a9918c42a3f63e9405b3fe05360ea28ef9c677.png",
    raised: 125000,
    goal: 500000,
    backers: 890,
    daysLeft: 35,
    zakatVerified: false,
    featured: false,
    trending: true,
    organizer: "Rebuild Turkey Initiative",
    updates: [
      {
        id: 1,
        date: "2024-10-11",
        title: "First 5 Homes Under Construction",
        content: "Construction has begun on the first 5 homes. Families are excited to move in soon!"
      }
    ],
    comments: []
  },
  {
    id: 6,
    title: "Vocational Training for Women in Afghanistan",
    description: "Empower 200 women with skills training in tailoring, embroidery, and handicrafts",
    story: `Women in Afghanistan face severe restrictions on education and employment. This program provides vocational training that women can use to earn income from home, supporting their families while respecting cultural norms.

Training includes:
• Tailoring and garment making
• Traditional embroidery techniques
• Handicraft production
• Business and financial literacy
• Marketing and sales skills

Each 6-month program includes:
• Professional instructors
• Sewing machines and materials
• Starter business kits
• Ongoing mentorship
• Market connections

Success stories from our previous programs show women earning $100-300 per month, which is life-changing for their families. Many have started small businesses and now employ other women in their communities.

This isn't just about skills – it's about dignity, independence, and hope. Your support empowers women to provide for their families and build better futures.`,
    category: "Women Empowerment",
    country: "Afghanistan",
    image: "/images/Campaigns copy/Priority 2/62b8e5df65d501b474f027e48224024a1e0a4a00.png",
    raised: 18000,
    goal: 40000,
    backers: 210,
    daysLeft: 30,
    zakatVerified: true,
    featured: false,
    trending: false,
    organizer: "Women's Empowerment Network",
    updates: [],
    comments: []
  },
  {
    id: 7,
    title: "Feed Hungry Families in Yemen",
    description: "Provide monthly food packages to 500 families facing severe food insecurity",
    story: `Yemen is experiencing one of the world's worst humanitarian crises. Millions face starvation, and children are dying from malnutrition. Your support can save lives.

Each food package contains:
• Rice (10 kg)
• Flour (10 kg)
• Cooking oil (2 liters)
• Sugar (2 kg)
• Lentils (2 kg)
• Tea and dates
• Canned goods

These packages feed a family of 6 for one month. The cost per package is just $50.

Our distribution network ensures food reaches the most vulnerable families:
• Widows with children
• Elderly without support
• Displaced families
• Families with disabled members

We work with local partners who know the communities and can identify those in greatest need. All distributions are monitored to ensure transparency and accountability.

The situation in Yemen is desperate, but together we can make a difference. No family should go to bed hungry.`,
    category: "Food Security",
    country: "Yemen",
    image: "/images/Campaigns copy/Priority 1/starvation_in_gaza_is_real_help_us_feed_the_oppressed_SADS 1447 (14)-700x525.png",
    raised: 15000,
    goal: 25000,
    backers: 300,
    daysLeft: 12,
    zakatVerified: true,
    featured: false,
    trending: true,
    organizer: "Yemen Relief Coalition",
    updates: [],
    comments: []
  },
  {
    id: 8,
    title: "Solar Power for Rural School in Pakistan",
    description: "Install solar panels to provide reliable electricity for 300 students",
    story: `The village school in rural Pakistan has 300 students but no reliable electricity. Classes end when the sun sets, and students cannot study at night. This limits their educational opportunities and future prospects.

This project will install:
• Solar panel system (10 kW)
• Battery storage
• LED lighting for classrooms
• Ceiling fans for comfort
• Power for computers and projectors

Benefits of this project:
• Extended school hours
• Evening adult literacy classes
• Computer lab for digital learning
• Improved learning environment
• Reduced operating costs

The solar system will last 25+ years and save the school thousands in electricity costs. These savings can be invested in books, supplies, and teacher training.

Education is the key to breaking the cycle of poverty. By providing reliable power, we're opening doors to better education and brighter futures for these children.`,
    category: "Education",
    country: "Pakistan",
    image: "/images/Campaigns copy/Priority 2/8775602a95dac50e3ec9f38521924c4976469f1b.png",
    raised: 6500,
    goal: 12000,
    backers: 95,
    daysLeft: 28,
    zakatVerified: false,
    featured: false,
    trending: false,
    organizer: "Bright Future Foundation",
    updates: [],
    comments: []
  }
];

export const categories = [
  "All Categories",
  "Emergency Relief",
  "Water & Sanitation",
  "Education",
  "Healthcare",
  "Women Empowerment",
  "Food Security"
];

export const countries = [
  "All Countries",
  "Palestine",
  "Kenya",
  "Syria",
  "Bangladesh",
  "Turkey",
  "Afghanistan",
  "Yemen",
  "Pakistan"
];

export const sortOptions = [
  { value: "trending", label: "Trending" },
  { value: "ending_soon", label: "Ending Soon" },
  { value: "newest", label: "Newest" },
  { value: "most_funded", label: "Most Funded" }
];

