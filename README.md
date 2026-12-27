# SmartLearn – Smart School Learning and National Examination Revision Platform

## 1. Project Description

SmartLearn is a web-based learning platform designed to help students access learning materials, practise examination questions, take interactive quizzes, and monitor their academic progress.

The platform provides a simple and responsive interface for students to improve their understanding of different Software Development subjects.

## 2. Project Objectives

- Provide students with organized learning materials.
- Allow students to practise examination questions.
- Provide interactive quizzes with automatic marking.
- Help students monitor their learning progress.
- Make learning resources accessible through a responsive website.

## 3. Technologies Used

- **React.js** – Building reusable user interface components.
- **Next.js** – Application framework and page routing.
- **JavaScript** – Application functionality.
- **Tailwind CSS** – Website styling and responsive design.
- **Browser localStorage** – Storing demonstration user accounts, followed subjects, and quiz results.
- **Git and GitHub** – Version control and source-code hosting.

## 4. Main Features

1. Homepage with platform information.
2. Responsive navigation bar.
3. Student registration and login interfaces.
4. Student dashboard.
5. Subject selection and learning materials.
6. Dynamic subject and topic pages.
7. Examination practice questions.
8. Interactive quizzes with selectable answers.
9. Automatic quiz marking and score calculation.
10. Follow and unfollow subjects.
11. Quiz history and learning progress.
12. Responsive mobile navigation.

## 5. Available Subjects

The platform currently includes:

- React Development
- Machine Learning
- Blockchain Technology

Each subject contains learning topics and examination practice questions.

## 6. Project Structure

```text
l5-sod-vacation-web/
│
├── app/
│   ├── components/
│   │   └── Navbar.js
│   │
│   ├── dashboard/
│   │   └── page.js
│   │
│   ├── data/
│   │   ├── modules.js
│   │   └── questions.js
│   │
│   ├── login/
│   │   └── page.js
│   │
│   ├── practice/
│   │   └── page.js
│   │
│   ├── quiz/
│   │   └── page.js
│   │
│   ├── subjects/
│   │   ├── [subject]/
│   │   │   ├── [topic]/
│   │   │   │   └── page.js
│   │   │   └── page.js
│   │   └── page.js
│   │
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── public/
├── package.json
├── package-lock.json
└── README.md
```

## 7. Installation and Setup

### Requirements

- Node.js
- npm
- Git
- A code editor such as Visual Studio Code

### Installation

1. Clone the repository:

```bash
git clone https://github.com/athanasemn/l5-sod-school-platform.git
```

2. Open the project folder:

```bash
cd l5-sod-school-platform
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the application in your browser:

```text
http://localhost:3000
```

## 8. Data Storage

SmartLearn uses browser localStorage for its classroom demonstration data.

The application stores:

- Registered demonstration user accounts.
- Current logged-in user.
- Followed subjects.
- Quiz results and scores.

The stored information remains in the browser unless it is cleared.

**Security note:** The localStorage-based authentication is for educational demonstration only. It is not suitable for production use.

## 9. Responsive Design

The application uses Tailwind CSS responsive utilities to support different screen sizes, including desktop, tablet, and mobile devices.

The navigation menu adapts to smaller screens to make the platform easier to use.

## 10. Author

**Name:** Niyogisubizo Maniragaba Athanase

**Program:** Level 5 Software Development (L5 SOD B)

**Project:** Vacation Innovation Challenge

## 11. Conclusion

SmartLearn provides students with a platform for accessing learning materials, practising examination questions, taking quizzes, and tracking their learning progress.

The project demonstrates the practical application of React.js, Next.js, JavaScript, Tailwind CSS, and Git in developing a responsive educational web application.