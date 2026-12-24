// Edit this file to update the portfolio. The layout lives in App.jsx.
export const links = {
  github: "https://github.com/Brahminladka",
  linkedin: "https://www.linkedin.com/in/amantiwari-86b618229",
  credly: "https://www.credly.com/users/aman-tiwari.in",
  email: "aman12tiwari3@gmail.com",
  phone: "+919699353591",
  cv: `${import.meta.env.BASE_URL}Aman_Tiwari_CV.pdf`,
};

export const figures = [
  ["100,000+", "raw web records cleaned into stakeholder reports"],
  ["1,300+", "RTO and OEM dashboards collected automatically"],
  ["~12 hrs/day", "of manual data collection removed (estimate)"],
  ["500+", "automated tests written across three AI and data tools"],
];

export const jobs = [
  ["Dec 2025 – Present", "Jr. Software Developer", "Indiagators Services Pvt Ltd", "Building FinCon AI, a suite of data and automation tools: email and lead validation, resumable data pipelines, and certificate generation that replaced manual paperwork."],
  ["Sep – Dec 2025", "Data Scientist Intern", "Alok Ingots Pvt Ltd", "Automated reporting with Google Apps Script and Sheets, including pivot-table dashboards and a lightweight CRM."],
  ["Mar – Jun 2025", "AI and Data Engineering Intern", "Scinovate Technologies Pvt Ltd", "Standardised 100,000+ records for Power BI and automated collection from 1,300+ dashboards."],
  ["Jan – Feb 2025", "AI/ML Intern", "Edunet Foundation", "Built a solar forecasting regression model (R² = 0.87) and other models with 85–91% accuracy."],
  ["Jun – Aug 2021", "Software and Web Developer Intern", "Infosec", "Built responsive internal web applications."],
];

export const skills = [
  ["Analytics", "SQL, Power BI, DAX, advanced Excel, exploratory analysis, dashboards"],
  ["Data engineering", "Python, Pandas, NumPy, ETL, data cleaning, SQLAlchemy, Alembic"],
  ["AI and LLMs", "RAG, LangChain, ChromaDB, Groq, Gemini, Claude, OpenAI, NVIDIA NIM, Ollama, scikit-learn"],
  ["Automation", "Playwright, Selenium, Chrome extensions, Google Apps Script, n8n, Google Sheets, Excel"],
  ["Backend", "FastAPI, Flask, Django, REST APIs, OAuth 2.0"],
  ["Databases and cloud", "PostgreSQL, MySQL, SQLite, MongoDB, AWS and Google Cloud foundations"],
];

const drive = (id) => `https://drive.google.com/file/d/${id}/view`;
const badge = (id) => `https://www.credly.com/badges/${id}`;

// [name, issuer, date, link to proof]
export const certs = [
  ["Data and AI", [
    ["Data Analytics, grade A", "Capgemini and ICT Academy", "Jan 2025", drive("17mxusEFJKTijvUvS7ZWNigvRHjgRIwbR")],
    ["Machine Learning, Deep Learning, Computer Vision, IoT and ABAP", "SAP Code Unnati, Edunet Foundation", "2023–24", drive("17sxSKrLD6XEv_SwlsmzofAJwS8hvWeFn")],
    ["Enterprise Data Science", "IBM", "", null],
    ["Machine Learning and Python bootcamp", "Ed-Spread", "", drive("1_jcMVUNghjzyBMFKHBxLXP0Aq_2MOS8C")],
  ]],
  ["Cloud", [
    ["Build Infrastructure with Terraform", "Google Cloud", "Apr 2024", badge("a93f3ae1-ba33-4659-ba78-49e0f6280cdb")],
    ["Develop Your Google Cloud Network", "Google Cloud", "Apr 2024", badge("e83b5985-5d02-4318-92b1-f797fa8cffe1")],
    ["Implement Load Balancing on Compute Engine", "Google Cloud", "Apr 2024", badge("71ce56df-fbb2-4e54-9ef1-f6e4b44da68b")],
    ["Set Up an App Dev Environment", "Google Cloud", "Apr 2024", badge("fcb75113-39c8-43c8-b42e-33ef041fe780")],
    ["Introduction to Cloud", "AWS Academy", "Mar 2024", badge("a9a4c974-cbf6-41a9-9eb8-8bffec32d684")],
  ]],
  ["Programming", [
    ["Object-Oriented Programming in Python", "DataCamp", "Feb 2023", drive("1yR_N9i8wmsv2U2gtkGgOiLZKYdz8YZZP")],
    ["Introduction to Python", "DataCamp", "Feb 2023", drive("1uVE-3_Cjf9HLNyqpwLCw2jQ9JWEFk5mI")],
    ["Web and Mobile App Development training", "Infosec Developers", "Aug 2021", drive("1IGXBwnb5gtX6BfMoyDZBwftK_3xMPctG")],
  ]],
];
