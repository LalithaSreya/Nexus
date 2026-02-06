export const monthlyFocus = {
  title: "This Month’s Focus",
  topics: [
    {
      id: "git",
      label: "Git & Version Control",
      reason: "Essential for collaboration and internships"
    },
    {
      id: "api",
      label: "APIs & REST",
      reason: "Core concept for frontend–backend integration"
    },
    {
      id: "cloud",
      label: "Cloud Basics",
      reason: "Increasingly expected in entry-level roles"
    }
  ]
};

const paths = [
  {
    id: "software",
    name: "Software Development",
    topics: [
      {
        id: "git",
        title: "Git & Version Control",
        category: "must",
        trend: "evergreen",
        description:
          "Learn how version control works and how developers collaborate."
      },
      {
        id: "api",
        title: "APIs & REST",
        category: "awareness",
        trend: "important-now",
        description:
          "Understand how frontend and backend communicate."
      },
      {
        id: "cloud",
        title: "Cloud Basics",
        category: "revisit",
        trend: "trending",
        description:
          "Basic understanding of cloud platforms and services."
      }
    ]
  },

  {
    id: "data",
    name: "Data Science",
    topics: [
      {
        id: "python",
        title: "Python for Data",
        category: "must",
        trend: "evergreen",
        description:
          "Core Python concepts used in data analysis."
      },
      {
        id: "stats",
        title: "Statistics Basics",
        category: "must",
        trend: "important-now",
        description:
          "Mean, median, probability, and distributions."
      },
      {
        id: "ml",
        title: "Machine Learning Overview",
        category: "revisit",
        trend: "trending",
        description:
          "High-level understanding of ML concepts."
      }
    ]
  },

  {
    id: "upsc",
    name: "UPSC Preparation",
    topics: [
      {
        id: "polity",
        title: "Indian Polity",
        category: "must",
        trend: "evergreen",
        description:
          "Constitution, governance, and political system."
      },
      {
        id: "economy",
        title: "Indian Economy",
        category: "revisit",
        trend: "important-now",
        description:
          "Basic economic concepts and current issues."
      },
      {
        id: "current",
        title: "Current Affairs",
        category: "awareness",
        trend: "trending",
        description:
          "Important national and international events."
      }
    ]
  }
];

export default paths;
