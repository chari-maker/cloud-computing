/*==========================================================================
  CHARIDS CLOUD  -  Cloud Computing
  --------------------------------------------------------------------------
  This is the only file you need to edit for content.
    1. BRANDING / SUBJECT CODE  -> laboratory, labMeta
    2. STUDENT + LINKS          -> student, social
    3. MODULES                  -> modules (PDFs live in assets/modules/)
    4. TOOLS                    -> tools (cloud platforms & technologies)
    5. PROJECTS                 -> projects
  After editing, refresh the browser. No build step is needed.
==========================================================================*/

var laboratory = {
  name: "CHARIDS CLOUD",
  tagline: "Cloud Computing",
  address: "SREE SAINATH NAGAR, A. RANGAMPETA, TIRUPATI - 517102"
};

var labMeta = {
  subjectCode: "22IT102003",
  subjectName: "Cloud Computing",
  academicYear: "2025 - 2026",
  department: "Department of Computer Science & Engineering",
  copyrightYear: "2026",
  footerNote: "Course material is for academic use."
};

var student = {
  photo: "assets/img/student-photo.jpg",
  name: "Ch. Mallikarjuna Chari",
  idNumber: "24102A030013",
  section: "B.Tech - CSE | Batch 2027",
  faculty: "S.Bosubabu",
  profession: "Student"
};

var social = {
  githubUrl: "https://github.com/chari-maker",
  githubLabel: "chari-maker",
  linkedinUrl: "https://in.linkedin.com/in/ch-mallikarjuna-chari-0a7a3b33a",
  linkedinLabel: "LinkedIn",
  email: "chmallikarjunachari@gmail.com"
};

/* -------------------------------------------------------------------------
   MODULES  (order = bottom of the stack to the top on the home page)
     slides  number of pages in the PDF
     topics  short list shown on the Modules page
   ------------------------------------------------------------------------- */
var modules = [
  {
    id: 1,
    title: "Cloud Computing and Virtualization",
    subtitle: "What the cloud is, why it exists, and the virtualization underneath it.",
    slides: 58,
    topics: [
      "Origin and influences", "Data centers", "Virtual machines and hypervisors",
      "Goals and benefits", "Risks and challenges", "Provider and consumer roles",
      "Five essential characteristics", "Server, storage and network virtualization",
      "Xen, VMware and Hyper-V"
    ],
    pdfs: [{ title: "Module 1 - Cloud Computing and Virtualization", file: "assets/modules/module-1.pdf" }]
  },
  {
    id: 2,
    title: "Cloud Models and Architecture",
    subtitle: "Reference models, deployment and service models, and the cloud stack.",
    slides: 38,
    topics: [
      "NIST cloud model", "Cloud Cube model", "Cloud deployment models",
      "Cloud service models", "Cloud architecture", "Cloud computing stack",
      "Role of APIs", "The browser as an operating system", "Jolicloud and Chrome OS"
    ],
    pdfs: [{ title: "Module 2 - Cloud Models and Architecture", file: "assets/modules/module-2.pdf" }]
  },
  {
    id: 3,
    title: "Cloud Services and Capacity Planning",
    subtitle: "IaaS, PaaS, SaaS and the other as-a-Service offerings, plus sizing a system.",
    slides: 46,
    topics: [
      "Infrastructure as a Service", "Workloads, pods and silos", "Platform as a Service",
      "Software as a Service", "Service-oriented architecture", "CRM and Salesforce",
      "Identity as a Service", "Compliance as a Service", "Capacity planning and load testing"
    ],
    pdfs: [{ title: "Module 3 - Cloud Services and Capacity Planning", file: "assets/modules/module-3.pdf" }]
  },
  {
    id: 4,
    title: "Platform as a Service and Cloud Platforms",
    subtitle: "PaaS application frameworks, Google's platform and Microsoft's cloud services.",
    slides: 38,
    topics: [
      "PaaS application frameworks", "Drupal, LongJump and Squarespace", "WaveMaker",
      "Google PaaS portfolio", "Google Web Toolkit", "Google App Engine",
      "Microsoft cloud services", "Windows Azure platform", "Windows Live services"
    ],
    pdfs: [{ title: "Module 4 - Platform as a Service and Cloud Platforms", file: "assets/modules/module-4.pdf" }]
  },
  {
    id: 5,
    title: "Amazon Web Services",
    subtitle: "Compute, storage and database services on AWS.",
    slides: 30,
    topics: [
      "AWS components and services", "Amazon EC2 and AMIs", "EC2 pricing models",
      "Creating an EC2 instance", "Amazon S3", "Amazon EBS", "Amazon CloudFront",
      "SimpleDB and RDS", "Choosing a database in AWS"
    ],
    pdfs: [{ title: "Module 5 - Amazon Web Services", file: "assets/modules/module-5.pdf" }]
  }
];

/* The five essential characteristics, from Module 1 (shown on the home page). */
var characteristics = [
  { name: "On-demand self-service", line: "Provision resources yourself, instantly, with no ticket to the provider." },
  { name: "Broad network access", line: "Reach services from a laptop, phone or tablet over the ordinary internet." },
  { name: "Resource pooling", line: "Many tenants share one pool of infrastructure, assigned dynamically." },
  { name: "Rapid elasticity", line: "Scale up for a festival sale, scale back down when the crowd leaves." },
  { name: "Measured service", line: "Usage is metered and billed, like units on an electricity bill." }
];

/* -------------------------------------------------------------------------
   TOOLS  (cloud platforms and technologies named in the modules)
     modules  module ids where it appears
   ------------------------------------------------------------------------- */
var tools = [
  { id: "aws", name: "Amazon Web Services", category: "Cloud Platform", modules: [1, 5],
    desc: "Amazon's cloud platform: compute, storage, databases and content delivery.",
    url: "https://aws.amazon.com/" },
  { id: "azure", name: "Microsoft Azure", category: "Cloud Platform", modules: [1, 4],
    desc: "Microsoft's cloud platform, built on the Windows Azure platform covered in Module 4.",
    url: "https://azure.microsoft.com/" },
  { id: "gcp", name: "Google Cloud", category: "Cloud Platform", modules: [1, 4],
    desc: "Google's cloud platform, including its PaaS portfolio and App Engine.",
    url: "https://cloud.google.com/" },
  { id: "ec2", name: "Amazon EC2", category: "AWS Service", modules: [5],
    desc: "Resizable virtual servers launched from Amazon Machine Images.",
    url: "https://aws.amazon.com/ec2/" },
  { id: "s3", name: "Amazon S3", category: "AWS Service", modules: [5],
    desc: "Object storage for any amount of data, accessed over the web.",
    url: "https://aws.amazon.com/s3/" },
  { id: "ebs", name: "Amazon EBS", category: "AWS Service", modules: [5],
    desc: "Block storage volumes that attach to EC2 instances.",
    url: "https://aws.amazon.com/ebs/" },
  { id: "cloudfront", name: "Amazon CloudFront", category: "AWS Service", modules: [5],
    desc: "Content delivery network that serves content from edge locations.",
    url: "https://aws.amazon.com/cloudfront/" },
  { id: "rds", name: "Amazon RDS", category: "AWS Service", modules: [5],
    desc: "Managed relational databases. Module 5 compares it with SimpleDB.",
    url: "https://aws.amazon.com/rds/" },
  { id: "gae", name: "Google App Engine", category: "PaaS", modules: [4],
    desc: "Google's platform for building and hosting web applications.",
    url: "https://cloud.google.com/appengine" },
  { id: "gwt", name: "Google Web Toolkit", category: "PaaS", modules: [4],
    desc: "Toolkit for writing browser applications in Java.",
    url: "https://www.gwtproject.org/" },
  { id: "salesforce", name: "Salesforce", category: "SaaS", modules: [3],
    desc: "The standard SaaS example: customer relationship management in the cloud.",
    url: "https://www.salesforce.com/" },
  { id: "drupal", name: "Drupal", category: "PaaS", modules: [4],
    desc: "Open-source content management framework covered with the PaaS frameworks.",
    url: "https://www.drupal.org/" },
  { id: "xen", name: "Xen", category: "Virtualization", modules: [1],
    desc: "Open-source hypervisor, common in academic and enterprise clouds.",
    url: "https://xenproject.org/" },
  { id: "vmware", name: "VMware", category: "Virtualization", modules: [1],
    desc: "The most used commercial virtualization platform, common in corporate data centers.",
    url: "https://www.vmware.com/" },
  { id: "hyperv", name: "Microsoft Hyper-V", category: "Virtualization", modules: [1],
    desc: "Microsoft's hypervisor, integrated with Windows Server.",
    url: "https://learn.microsoft.com/virtualization/hyper-v-on-windows/" }
];

/* -------------------------------------------------------------------------
   PROJECTS  (leave the list empty to show the empty state)
     { title, tools, desc, github }
   ------------------------------------------------------------------------- */
var projects = [];
