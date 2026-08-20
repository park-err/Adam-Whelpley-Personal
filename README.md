# 💻 Adam Whelpley Personal Site

> Built by Adam Whelpley with Vuetify

## 🎯 Project Overview

---

This is a personal site that also serves as my portfolio. My site allows employers and recruiters to get a better understanding of my abilities and skills, view my featured projects, and determine whether or not I would be a good fit for their company. The application integrates Google Gemini to generatively write a pitch of myself using my qualifications and the inputs from the employer/recruiter about the job position.

## 🔧 Setup

---

Add .env file to root directory with the following environmental variables defined:

```
VITE_GEMINI_API_KEY=Your_API_Key
VITE_GEMINI_MODEL_NAME=Preferred_Gemini_Model
```

## 🚀 Site Components

---

- About me section
  - My name, titles, and a picture of me
  - A short bio
  - My skills
- Project showcase
  - Featured Projects
- Hiring Section
  - Form with inputs: Job Position and Job Description
  - Generated pitch
