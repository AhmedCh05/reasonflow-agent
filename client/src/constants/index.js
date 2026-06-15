export const PHASES = [
  {
    id: "parse",
    label: "Parse Requirements",
    icon: "📋",
    color: "#6366F1",
    description: "Extracting goals, constraints & user types",
  },
  {
    id: "tasks",
    label: "Decompose Tasks",
    icon: "🧩",
    color: "#10B981",
    description: "Breaking into epics, stories & tasks",
  },
  {
    id: "timeline",
    label: "Estimate Timeline",
    icon: "📅",
    color: "#F59E0B",
    description: "Sprint planning & milestone mapping",
  },
  {
    id: "architecture",
    label: "Design Architecture",
    icon: "🏗️",
    color: "#EC4899",
    description: "System design & tech stack selection",
  },
  {
    id: "plan",
    label: "Project Plan",
    icon: "🗂️",
    color: "#8B5CF6",
    description: "Synthesizing executive project plan",
  },
];

export const RESULT_TABS = [
  { id: "overview",      label: "Overview",       icon: "📋" },
  { id: "tasks",         label: "Task Breakdown",  icon: "🧩" },
  { id: "timeline",      label: "Timeline",        icon: "📅" },
  { id: "architecture",  label: "Architecture",    icon: "🏗️" },
  { id: "plan",          label: "Project Plan",    icon: "🗂️" },
];

export const SAMPLE_PROJECTS = [
  {
    label: "E-Commerce Platform",
    icon: "🛒",
    text: `Build a multi-vendor e-commerce platform:
- User registration and authentication (buyers & sellers)
- Product catalog with categories, search, and filtering
- Shopping cart and checkout with Stripe payment integration
- Vendor dashboard for inventory and order management
- Admin panel for platform oversight
- Real-time order tracking and notifications
- Product reviews and ratings system
- Mobile-responsive design
Target: 10,000 concurrent users, launch in 6 months`,
  },
  {
    label: "AI Healthcare App",
    icon: "🏥",
    text: `Create an AI-powered healthcare management system:
- Patient portal with medical history, appointments, prescriptions
- AI symptom checker using NLP and medical knowledge base
- Telemedicine video consultation with doctors
- EHR integration (HL7 FHIR standard)
- HIPAA-compliant data storage and transmission
- Analytics dashboard for healthcare providers
Constraints: HIPAA compliance, FDA regulations, 99.99% uptime SLA`,
  },
  {
    label: "DevOps Platform",
    icon: "⚙️",
    text: `Build an internal developer platform (IDP) for engineering teams:
- Self-service infrastructure provisioning (Kubernetes clusters, databases)
- CI/CD pipeline management with GitHub/GitLab integration
- Service catalog with templates and blueprints
- Cost monitoring and optimization recommendations
- Security scanning and compliance reporting
- Multi-cloud support (AWS, Azure, GCP)
Team size: 200 engineers, 50+ microservices`,
  },
];
