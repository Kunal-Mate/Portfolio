# Kunal Madhukar Mate — Developer Portfolio Documentation

Live Website: https://kunalmate.dev

---

## 1. Architecture & File Overview

- **`index.html`**: Main portfolio page using a centered `max-w-4xl` 12-column desktop layout (`md:col-span-4` sidebar + `md:col-span-8` main column) with `.glass` cards, `.glow` highlights, fixed header navigation, SVG + CSS Hero Request Flow diagram, Experience, Categorized Skills, Technology-filterable Projects grid, Freelance Services, Why Hire Me, GitHub Activity, Contact form, and Footer.
- **`project.html`**: Dynamic case-study page reading `?id=<project.id>` from the URL and loading project details from `projects.json` (The Problem, What It Does, My Contribution, Tech Stack, System Architecture, Key Features, System Workflow, Development Process, and Lightbox Screenshot Gallery).
- **`projects.json`**: Single source of truth for all 6 portfolio projects (`zibling`, `msm-daily-seva`, `b2b-distributor`, `xsize`, `pet-tracker`, `mystic-villa`).
- **`main.js`**: Vanilla JavaScript handling accessible mobile menu toggling, contact form submission (FormSubmit AJAX with `/api/contact` server relay and `mailto:` fallback), FLIP technology filter rearrangement, and card-to-detail page transitions.
- **`input.css` & `output.css`**: Tailwind CSS source (`input.css`) compiled into `output.css` via `npm run build:css` (`tailwind.config.js`).
- **`style.css`**: Global `#050505` starfield background (`images/starts1.svg`, `images/starts2.svg`, `images/starts3.svg`) and footer layout.
- **`server.js`**: Express server listening on `0.0.0.0:3000`, serving static assets and providing the `POST /api/contact` validation/relay endpoint.
- **`public/assets/aistudio/`**: Stores the resume PDF (`Resume.docx__1__79b02bbc.pdf`), Zibling screenshots, and B2B Distributor screenshots.

### Commands

```bash
npm install          # Install express and tailwindcss
npm run build:css    # Rebuild output.css from input.css
npm run build        # Build CSS and syntax-check server.js
npm run lint         # Syntax-check server.js and main.js
npm run dev          # Start server on port 3000
```

---

## 2. Portfolio Content (Resume Source of Truth)

### Header & Contact
- **Name**: Kunal Madhukar Mate
- **Role**: Full Stack Developer
- **Experience**: 3 Years
- **Core Stack**: PHP/Laravel, MySQL, and AWS • React and React Native
- **Phone**: +91-8857052882
- **Email**: kunalm.mate@gmail.com
- **Location**: Kalyan, India
- **Portfolio**: https://kunalmate.dev
- **GitHub**: https://github.com/Kunal-Mate
- **LinkedIn**: https://linkedin.com/in/kunal-mate-27nov99

### Education
1. **MS / M.Sc (Science) | Information Technology (Cloud Computing)** — Mumbai University (2024) • CGPA: 8.5/10
2. **B.Sc (Science) | Computer Science and Technology** — Mumbai University (2020) • CGPA: 8.8/10

### Certifications & Achievements
- **AWS Certified Cloud Practitioner** — Amazon Web Services (Completed 07-2023)
- **Internship Accomplishment Certificate** — KlouD InnoVisionZ (2021)

### Languages
- **Marathi**: Native
- **Hindi**: Fluent
- **English**: Intermediate

### Work Experience & Internships

1. **Full Stack Developer — Lazy Tech Infotech Solution** (`Nov 2023 – Present`, Full-Time • Onsite)
   - Developed and maintained PHP/Laravel RESTful APIs handling 10K+ daily requests, reducing average response time by 35% through Eloquent ORM optimization and Redis caching.
   - Designed and deployed scalable AWS infrastructure (EC2, S3, RDS, Lambda) using CloudFormation for infrastructure as code.
   - Built responsive React and React Native frontends consuming Laravel and Node.js APIs, improving task completion rate by 40% in user testing.
   - Migrated legacy PHP applications to serverless architectures on Azure Functions and AWS Lambda, decreasing infrastructure maintenance effort by 60% while supporting 5K+ monthly active users.
   - Led Agile development of React Native mobile applications with native Java/XML integration, delivering three cross-platform solutions that increased client engagement by 55%.

2. **Cloud Trainee — Magic Bus India Foundation** (`Jun 2023 – Nov 2023`, Full-Time • Onsite)
   - Built and deployed serverless AWS Lambda functions to automate data processing workflows for the "Pet Partner" mobile application.
   - Configured Amazon S3 for secure storage and retrieval of application data following AWS best practices.
   - Contributed to architecture and optimization of cloud-based solutions and gained hands-on proficiency in EC2, S3, RDS, Lambda, and CloudFormation.
   - Applied Agile, CI/CD, RESTful API, MVC, and Git version control practices in a collaborative environment.

3. **Junior Full Stack Developer — KlouD InnoVisionZ** (`Nov 2020 – Mar 2021`, Full-Time • Remote)
   - Engineered full-stack features for scalable web applications using the Laravel MVC framework and MySQL.
   - Contributed to relational database schema design and optimized data storage and retrieval processes.
   - Managed client CRM database and collaborated with senior developers to apply industry coding best practices, improving reliability and maintainability.

4. **CRM & Maintenance Intern (MPowerminds Website) — KlouD InnoVisionZ** (`2021`)
   - Managed database and contributed to optimization and maintenance of a client CRM and website.
   - Performed data migration, sorting, and filtering tasks and learned Laravel framework intricacies.
   - Collaborated with team members to test and validate website functionality and provide feedback to management.

### Technical Skills
- **Languages**: PHP, HTML, CSS, JavaScript, jQuery, Python, Java, XML
- **Frameworks**: Laravel, Node.js, React, React-Native
- **Cloud & DevOps**: AWS (EC2, S3, RDS, Lambda, CloudFormation, Amplify), Azure, Docker, CI/CD (GitHub Actions), Serverless Architecture, Microservices
- **Databases**: MySQL, MSSQL/SSMS, Redis
- **Tools & IDEs**: Git, GitHub, Postman, PHPUnit, Composer, Android Studio, VS Code, XAMPP
- **Practices**: RESTful API Design, MVC, Unit Testing, Git Workflows, Linux

### Freelance Services & Why Hire Me
- **PHP / Laravel APIs & CRMs**: Multi-tenant CRMs, RESTful APIs, role-based access, Razorpay/PhonePe/Delhivery integrations, and MySQL/Redis optimization.
- **React & React Native**: Cross-platform Expo mobile apps and React admin dashboards with OTP/KYC flows, maps, and push notifications.
- **AWS Cloud & Serverless**: EC2, S3, RDS, Lambda, CloudFormation IaC, CI/CD pipelines, and legacy PHP migrations to serverless.
- **Why Hire Me**: 10K+ daily API requests with 35% faster response times, 60% maintenance reduction via serverless migrations (5K+ MAU), 40% higher task completion, 55% higher client engagement, and AWS Certified Cloud Practitioner credentials.

---

## 3. Projects

### 1. Zibling — Multi-Vendor B2B/B2C E-Commerce Platform (`zibling`)
- **Problem**: Maintaining two separate native Android apps (Customer and Partner) created duplicated feature work and fragmented role-based workflows across retailers, vendors, and internal operations teams.
- **What It Does**: Unified React Native (Expo) marketplace and Laravel 12 web admin dashboard supporting OTP login, multi-document KYC onboarding, B2B MOQ/MOV cart validation, Razorpay/PhonePe/COD payments, vendor payout wallets, Delhivery shipment & E-Waybill tracking, Google Maps location picking, and Firebase push notifications.
- **My Contribution**: Consolidated dual Android apps into React Native (Expo) + Laravel 12 REST API; implemented OTP/KYC/role workflows, payments + payout wallets, Delhivery logistics, Google Maps, and Firebase push notifications.
- **Live Demo**: https://zibling.com
- **Assets**: Banner + 10 screenshots attached in `public/assets/aistudio/`.

### 2. MSM Daily Seva — Attendance & Temple Management App (`msm-daily-seva`)
- **Problem**: Shri Siddhivinayak Mayureshwar Mandir Sansthan (MSM) needed verifiable on-site attendance tracking, digital member IDs, bilingual English/Marathi support, and resilient offline caching.
- **What It Does**: Native Android app (Java, MVVM) with MPIN login, encrypted offline caching, CameraX/ML Kit QR scanning, and 500 m GPS geofenced venue validation backed by a custom PHP REST API on SQL Server, admin dashboards, FCM push, events/donations, and an iOS web companion.
- **My Contribution**: Built the Java MVVM Android app, QR + 500 m geofenced attendance system, PHP REST API & SQL Server analytics, FCM notifications, and responsive iOS web companion.

### 3. B2B Distributor Mobile App & Admin Platform (`b2b-distributor`)
- **Problem**: Wholesale distributors and retail shop owners needed a faster, verified workflow for GPS-verified shop onboarding, stock visibility, order processing, and invoice tracking.
- **What It Does**: React Native (Expo) ordering app with GPS registration, catalog, cart, and order/invoice tracking paired with a role-based Laravel 12 admin panel for shop approvals, stock management, invoicing, and Expo/Web Push alerts.
- **My Contribution**: Built the Expo mobile app, role-based Laravel 12 web admin panel, and real-time Expo Push & Web Push notification system.
- **Assets**: Banner + 9 screenshots attached in `public/assets/aistudio/`.

### 4. XSize — Excise Liquor & Tenancy CRM (`xsize`)
- **Problem**: Liquor retailers, hotels, and clubs face error-prone pack-wise inventory math (ML-to-bottle and bottle-to-case conversions) and strict monthly government excise compliance filings.
- **What It Does**: Multi-tenant SaaS CRM tracking purchases, sales, transfers, breakage, and outlet operations with automated ML-to-bottle/case conversions and excise compliance reports.
- **My Contribution**: Built multi-tenant Laravel modules, automated conversion engine, brand-wise stock tracking, and automated excise compliance reporting on MySQL.
- **Assets**: `images/xsizeDark.png` banner + `images/xsize4.png`, `images/xsize2.png`, `images/xsize3.png`.

### 5. Pet-Tracker — Mobile Application (`pet-tracker`)
- **Problem**: Pet tracking and adoption workflows required scalable data processing and reliable photo storage without managing always-on backend servers.
- **What It Does**: React Native mobile application backed by serverless AWS Lambda workflows, AWS Amplify integration, and Amazon S3 photo/data storage.
- **My Contribution**: Developed the React Native app, deployed AWS Lambda data processing functions, and configured Amazon S3 and AWS Amplify.

### 6. Mystic Villa — Hotel Management System (`mystic-villa`)
- **Problem**: Resorts and boutique hotels needed centralized visibility into room availability, booking conflict prevention, guest check-in/out status, and billing records.
- **What It Does**: Streamlines room reservations, guest check-in/out, billing/invoicing, and operational financial reports.
- **My Contribution**: Built Laravel + MySQL reservation, guest management, conflict checking, and billing modules deployed on VPS/Plesk.
- **Live Demo**: https://mysticvillas.in/
- **Assets**: `images/mysticVillas.png` banner + `images/mv (1).png`, `images/mv (4).png`, `images/mv (3).png`.

---

## 4. Pending Developer Notes (Not Shown in Production UI)

- **Live Demo / GitHub Links**: Add URLs in `projects.json` when public repos or demos are ready (`msm-daily-seva`, `b2b-distributor`, `xsize`, `pet-tracker`, and GitHub links for `zibling` and `mystic-villa`).
- **Screenshots**: Add screenshots to `images/` and list them in `projects.json` for `msm-daily-seva` and `pet-tracker` (currently using the neutral placeholder image).
- **Legacy Draft**: `js/project.json` is unused and can be safely removed during cleanup.
