# 💼 JobTrackIO — Job Application Tracker (Frontend)

JobTrackIO is a modern, full-stack web application designed to help job seekers efficiently track, organize, and manage their job applications in one central dashboard. Built with speed and usability in mind, it features real-time search, multi-criteria filtering, status tracking, and complete application details management.

---

## 🔗 Live Links

- **Live Frontend Application:** [https://jobtrackio.vercel.app/](https://jobtrackio.vercel.app/)
- **Live API Base URL:** `https://career-track-backend.vercel.app/api` *(Replace with your live API URL)*

---

## 🛠️ Technology Stack

- **Frontend Framework:** React.js (built with Vite / Next.js)
- **Language:** TypeScript
- **State & Server Data Fetching:** `@tanstack/react-query` (TanStack Query v5)
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Routing:** React Router
- **Deployment:** Vercel

---

## ✨ Main Features

- **Dashboard & Analytics:** Real-time overview of total applications, active interviews, offers, and rejections.
- **Full Application Management (CRUD):** Easily add, view detailed entries, edit statuses, and delete applications.
- **Quick View Details Modal:** Dedicated view modal displaying complete job information, application date, job post link, and notes.
- **Debounced Real-time Search:** Search applications by company name or job title without lag or excessive API calls (500ms debounce).
- **Multi-Filter & Sorting:** Filter applications by **Status** (*Saved, Applied, Assessment, Interview, Offer, Rejected*) or **Source** (*LinkedIn, Bdjobs, Indeed, Wellfound, Facebook, Referral, Other*), and sort by date.
- **Responsive Layout:** Clean UI optimized for mobile, tablet, and desktop screens.

---

## ⚙️ Environment Variables (`.env.example`)

Create a `.env` or `.env.local` file in the root directory and define the following variables:

```env
# Base API URL for backend integration
VITE_API_BASE_URL=[https://your-backend-api-url.com/api](https://your-backend-api-url.com/api)



💻 Local Installation Instructions
Follow these steps to set up and run the frontend project locally:

1 Clone the repository:

git clone [https://github.com/your-username/jobtrackio-frontend.git](https://github.com/your-username/jobtrackio-frontend.git)
cd jobtrackio-frontend