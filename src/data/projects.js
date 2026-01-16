export const projects = [
  {
    id: "project-001",
    title: "Azure Cloud Infrastructure Setup",
    year: 2024,
    category: "Cloud Computing",
    mood: "technical",
    tagline: "Scalable cloud infrastructure with disaster recovery",
    perspectives: {
      client: {
        goals: "Build reliable, scalable cloud infrastructure for enterprise applications",
        outcomes: "99.9% uptime achieved, reduced infrastructure costs by 30%"
      },
      personal: {
        process: "Designed VM architecture, configured Active Directory, implemented disaster recovery",
        challenges: "Ensuring security compliance while maintaining performance"
      },
      user: {
        experience: "Seamless access to resources with robust security",
        feedback: "System reliability has significantly improved"
      },
      technical: {
        stack: ["Microsoft Azure", "Virtual Machines", "Active Directory", "Azure Backup", "Network Security Groups"],
        architecture: "Multi-region deployment with automated disaster recovery"
      }
    },
    timeline: [
      {
        stage: "conception",
        date: "2024-06",
        artifacts: ["Infrastructure requirements", "Security assessment", "Cost analysis"]
      },
      {
        stage: "development",
        date: "2024-08",
        artifacts: ["VM deployment", "AD configuration", "Network setup"]
      },
      {
        stage: "launch",
        date: "2024-10",
        artifacts: ["Production deployment", "Documentation", "Team training"]
      },
      {
        stage: "future",
        date: "2025-01",
        artifacts: ["Planned: Azure Kubernetes Service", "AI/ML integration", "Cost optimization"]
      }
    ],
    images: ["/images/azure-infrastructure.jpg"],
    skills: ["Microsoft Azure", "VM Management", "Active Directory", "Disaster Recovery", "Network Security"],
    status: "completed",
    featured: true,
    depth: 1
  },
  {
    id: "project-002",
    title: "Enterprise Network Design",
    year: 2023,
    category: "Networking",
    mood: "technical",
    tagline: "Robust network architecture with OSPF and VLANs",
    perspectives: {
      client: {
        goals: "Design scalable network infrastructure for growing organization",
        outcomes: "Network performance improved 50%, zero downtime during expansion"
      },
      personal: {
        process: "Implemented OSPF routing, configured VLANs, set up ACLs and NAT/PAT",
        challenges: "Managing complex routing protocols and ensuring inter-VLAN security"
      },
      user: {
        experience: "Fast, reliable network connectivity across departments",
        feedback: "Network speeds and reliability have exceeded expectations"
      },
      technical: {
        stack: ["Cisco Routers", "Switches", "OSPF", "VLANs", "ACLs", "DHCP", "DNS"],
        architecture: "Three-tier hierarchical network with redundant paths"
      }
    },
    timeline: [
      { stage: "conception", date: "2023-03", artifacts: ["Network diagram", "IP addressing scheme"] },
      { stage: "development", date: "2023-05", artifacts: ["Router configuration", "VLAN setup", "Testing"] },
      { stage: "launch", date: "2023-07", artifacts: ["Production rollout", "Network documentation"] },
      { stage: "future", date: "2024-06", artifacts: ["SD-WAN implementation", "Network automation"] }
    ],
    images: ["/images/network-topology.jpg"],
    skills: ["CCNA", "OSPF", "VLANs", "Routing & Switching", "Network Security"],
    status: "completed",
    featured: true,
    depth: 2
  },
  {
    id: "project-003",
    title: "SAP MM Procurement System",
    year: 2023,
    category: "ERP Implementation",
    mood: "strategic",
    tagline: "Streamlined procure-to-pay process automation",
    perspectives: {
      client: {
        goals: "Automate procurement processes and improve inventory management",
        outcomes: "Purchase order processing time reduced 40%, inventory accuracy improved 95%+"
      },
      personal: {
        process: "Configured master data, implemented P2P workflow, trained end users",
        challenges: "Integrating complex business processes with SAP MM module"
      },
      user: {
        experience: "Simplified procurement with automated workflows",
        feedback: "Invoice verification process is much more efficient now"
      },
      technical: {
        stack: ["SAP MM", "Master Data Management", "MIRO", "Contract Management", "Inventory Management"],
        architecture: "End-to-end P2P process with automated invoice verification"
      }
    },
    timeline: [
      { stage: "conception", date: "2023-06", artifacts: ["Business requirements", "Process mapping"] },
      { stage: "development", date: "2023-09", artifacts: ["System configuration", "User training materials"] },
      { stage: "launch", date: "2023-12", artifacts: ["Go-live", "User documentation", "Support handover"] },
      { stage: "future", date: "2024-06", artifacts: ["SAP S/4HANA migration", "Mobile procurement app"] }
    ],
    images: ["/images/sap-mm-process.jpg"],
    skills: ["SAP MM", "Procurement", "Inventory Management", "MIRO", "ERP"],
    status: "completed",
    featured: true,
    depth: 3
  },
  {
    id: "project-004",
    title: "Interactive Portfolio Archive",
    year: 2025,
    category: "Web Development",
    mood: "innovative",
    tagline: "A living portfolio that evolves with my career",
    perspectives: {
      client: {
        goals: "Create a memorable online presence that stands out",
        outcomes: "A unique portfolio showcasing technical and creative skills"
      },
      personal: {
        process: "Designing 3D interactions, temporal navigation, emotional color system",
        challenges: "Balancing creativity with performance and usability"
      },
      user: {
        experience: "An explorable, interactive journey through projects and skills",
        feedback: "Coming soon - this is brand new!"
      },
      technical: {
        stack: ["React", "Three.js", "Framer Motion", "Tailwind CSS", "Vite"],
        architecture: "Component-based with 3D canvas layers and dynamic animations"
      }
    },
    timeline: [
      { stage: "conception", date: "2025-01", artifacts: ["Concept document", "Design mockups"] },
      { stage: "development", date: "2025-01", artifacts: ["Phase 1 complete - Foundation built"] },
      { stage: "launch", date: "2025-03", artifacts: ["Planned: Full deployment with 3D features"] },
      { stage: "future", date: "2025-06", artifacts: ["Voice commands", "AI assistant", "Project analytics"] }
    ],
    images: [],
    skills: ["React", "Three.js", "Framer Motion", "Tailwind CSS", "Web Design"],
    status: "in-progress",
    featured: true,
    depth: 0
  }
];

export const getProjectsByYear = (year) => {
  return projects.filter(p => p.year === year);
};

export const getProjectsByCategory = (category) => {
  return projects.filter(p => p.category === category);
};

export const getFeaturedProjects = () => {
  return projects.filter(p => p.featured);
};

export const getInProgressProjects = () => {
  return projects.filter(p => p.status === 'in-progress');
};
