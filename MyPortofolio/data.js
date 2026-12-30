// Portfolio content is kept here so it can be edited easily.

const portfolioData = {

    // ================= ABOUT ME =================

    about: {
        title: "About Me",

        content: `
            <p>
                I'm Andini Adelia Putri, an Information Systems
                undergraduate at Universitas Gunadarma with an
                interest in AI integration, workflow automation,
                and system analysis.
            </p>

            <div class="education">
                <h3>Education</h3>
                <strong>Universitas Gunadarma</strong>
                <p>
                    Bachelor of Information Systems
                    <br>2025 – Present
                </p>
                <span class="gpa">GPA 3.88 / 4.00</span>
            </div>

            <h3>Technical Skills</h3>

            <div class="skill-group">
                <h4>AI & Automation</h4>
                <div class="skills">
                    <span>Langflow</span>
                    <span>Prompt Engineering (Basic)</span>
                    <span>LLM Fundamentals</span>
                    <span>AI Agent Development (Fundamentals)</span>
                    <span>RAG</span>
                    <span>AI Workflow Integration</span>
                    <span>REST API Integration</span>
                    <span>Machine Learning (Fundamentals)</span>
                </div>
            </div>

            <div class="skill-group">
                <h4>Programming & Web Development</h4>
                <div class="skills">
                    <span>Python</span>
                    <span>VB.NET</span>
                    <span>Pascal</span>
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript (Basic)</span>
                    <span>Flask</span>
                </div>
            </div>

            <div class="skill-group">
                <h4>Database</h4>
                <div class="skills">
                    <span>SQL</span>
                    <span>Microsoft SQL Server (T-SQL)</span>
                    <span>MySQL</span>
                    <span>SQLite</span>
                    <span>Astra DB</span>
                    <span>SSMS</span>
                </div>
            </div>

            <div class="skill-group">
                <h4>System Analysis & Design</h4>
                <div class="skills">
                    <span>UML</span>
                    <span>ERD</span>
                    <span>Flowchart</span>
                    <span>System Modeling (Basic)</span>
                    <span>Draw.io</span>
                </div>
            </div>

            <div class="skill-group">
                <h4>Development & Deployment Tools</h4>
                <div class="skills">
                    <span>VS Code</span>
                    <span>Git</span>
                    <span>GitHub</span>
                    <span>Netlify</span>
                    <span>Vercel</span>
                </div>
            </div>

            <div class="skill-group">
                <h4>Productivity & Design</h4>
                <div class="skills">
                    <span>Microsoft Excel</span>
                    <span>Canva</span>
                </div>
            </div>
            `,

        photos: [{
                id: "about-1",
                caption: "Company Visit — blu by BCA Digital",
                description: "Company visit to blu by BCA Digital."
            },
            {
                id: "about-2",
                caption: "Me",
                description: "Personal photo."
            },
            {
                id: "about-3",
                caption: "Campus Life",
                description: "Welcoming new students."
            }
        ]
    },

    // ================= EXPERIENCE =================

    experience: {
        title: "Experience",

        content: `
            <div class="entry">
                <h3>Sekretariat Daerah Kabupaten Bogor</h3>
                <small>
                    Administrative Support Intern · Oct–Dec 2023
                </small>

                <p>
                    Supported daily administration, data entry,
                    correspondence and document management.
                </p>
            </div>

            <div class="entry">
                <h3>Himpunan Mahasiswa Sistem Informasi (HIMSI)</h3>
                <small>
                    Academic Division Staff · Nov 2026–Present
                </small>

                <p>
                    Share academic announcements and coordinate
                    academic activities and information distribution.
                </p>
            </div>

            <div class="entry">
                <h3>SI-DIGIDAW | UI/UX Design Bootcamp: HCI with Figma</h3>
                <small>
                    Logistics Division · Preparation phase
                </small>

                <p>
                    Coordinate technical preparations, online meeting
                    arrangements, digital attendance forms and QR code
                    check-in workflows for the UI/UX and AI for Web
                    Bootcamp.
                </p>
            </div>
        `,

        photos: [{
                id: "experience-1",
                caption: "Administrative Internship",
                description: "Internship documentation."
            },
            {
                id: "experience-2",
                caption: "HIMSI",
                description: "Student organization activities."
            },
            {
                id: "experience-3",
                caption: "SI-DIGIDAW | UI/UX Design Bootcamp: HCI with Figma",
                description: "Bootcamp preparation."
            }
        ]
    },

    // ================= PROJECTS =================

    projects: {
        title: "Projects",

        content: `
            <div class="entry">

                <h3>StudyMate AI</h3>
                <small>
                    Personal Project · RAG Academic Assistant
                </small>

                <p>
                    Developed a RAG-based academic assistant
                    that retrieves academic information from
                    documents and generates context-aware answers
                    through a web interface.
                </p>

                <div class="skills">
                    <span>Langflow</span>
                    <span>Gemini</span>
                    <span>Astra DB</span>
                    <span>Python</span>
                    <span>Flask</span>
                    <span>REST API</span>
                </div>

                <div class="project-links">
                    <a href="https://github.com/andiniiadeliaa/StudyMate-Ai"
                       target="_blank"
                       rel="noopener noreferrer">
                        Source Code
                    </a>

                    <a href="https://studymate-ai-nine-rust.vercel.app"
                       target="_blank"
                       rel="noopener noreferrer">
                        Live Demo
                    </a>
                </div>
            </div>

            <div class="entry">

                <h3>Smart Study Planner</h3>
                <small>
                    Personal Project · AI Workflow
                </small>

                <p>
                    Built an AI-assisted workflow to generate
                    personalized study plans based on learning
                    goals and available time.
                </p>

                <div class="skills">
                    <span>Langflow</span>
                    <span>Prompt Engineering</span>
                    <span>LLM</span>
                </div>

                <div class="project-links">
                    <a href="https://github.com/andiniiadeliaa/smart-study-planner"
                       target="_blank"
                       rel="noopener noreferrer">
                        Source Code
                    </a>
                </div>

            </div>

            <div class="entry">

                <h3>Student Attendance Management System</h3>
                <small>
                    Academic Group Project
                </small>

                <p>
                    Developed a web-based attendance system
                    in a team of four, featuring student
                    attendance submissions and lecturer recaps
                    with separate access.
                </p>

                <div class="skills">
                    <span>Python</span>
                    <span>Flask</span>
                    <span>SQLite</span>
                    <span>HTML</span>
                    <span>CSS</span>
                    <span>JavaScript</span>
                </div>

                <div class="project-links">
                    <a href="https://github.com/andiniiadeliaa/SistemAbsensiMahasiswa"
                       target="_blank"
                       rel="noopener noreferrer">
                        Source Code
                    </a>

                    <a href="https://sistemabsensimahasiswa-jmus.netlify.app"
                       target="_blank"
                       rel="noopener noreferrer">
                        Student Demo
                    </a>

                    <a href="https://sistemabsensimahasiswa-jmus.netlify.app/akses-dosen"
                       target="_blank"
                       rel="noopener noreferrer">
                        Lecturer Demo
                    </a>
                </div>

            </div>
        `,

        photos: [{
                id: "project-1",
                caption: "StudyMate AI",
                description: "RAG academic assistant interface."
            },
            {
                id: "project-2",
                caption: "Smart Study Planner",
                description: "AI workflow built with Langflow."
            },
            {
                id: "project-3",
                caption: "Attendance System",
                description: "Student attendance management interface."
            }
        ]
    },

    // ================= CERTIFICATES =================

    certificates: {
        title: "Certificates",

        content: `
            <div class="cert-list">

                <div>
                    <h3>AI Agent for Programming</h3>
                    <small>IBM SkillsBuild &amp; Hacktiv8, 2026</small>
                </div>

                <div>
                    <h3>Intelligent by Design: Build an AI Agent</h3>
                    <small>IBM SkillsBuild, 2026</small>
                </div>

                <div>
                    <h3>Introduction to Large Language Models</h3>
                    <small>IBM SkillsBuild, 2026</small>
                </div>

                <div>
                    <h3>Spec-Driven Development dengan Kiro</h3>
                    <small>Dicoding Indonesia, 2026</small>
                </div>

                <div>
                    <h3>Introduction to Modern AI</h3>
                    <small>Cisco Networking Academy, 2026</small>
                </div>

                <div>
                    <h3>Intro to Software Engineering</h3>
                    <small>RevoU Coding Camp, 2026</small>
                </div>

            </div>
        `,

        photos: [{
                id: "certificate-1",
                caption: "AI Agent for Programming",
                description: "IBM SkillsBuild & Hacktiv8"
            },
            {
                id: "certificate-2",
                caption: "Build an AI Agent",
                description: "IBM SkillsBuild"
            },
            {
                id: "certificate-3",
                caption: "Large Language Models",
                description: "IBM SkillsBuild"
            },
            {
                id: "certificate-4",
                caption: "Spec-Driven Development",
                description: "Dicoding Indonesia"
            },
            {
                id: "certificate-5",
                caption: "Introduction to Modern AI",
                description: "Cisco Networking Academy"
            },
            {
                id: "certificate-6",
                caption: "Software Engineering",
                description: "RevoU Coding Camp"
            }
        ]
    }
};