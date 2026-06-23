# React Props Template Project

A simple React UI template project created to understand React's Component-Based Architecture and how to pass data between components using Props.

This project was built for practice purposes to learn how small reusable components work together to create a complete UI structure.

## 📚 Concepts Covered

- React Component-Based Architecture
- Functional Components
- Parent and Child Components
- Props
- Reusable Components
- Component Composition
- Data Flow (Parent ➜ Child)
- JSX
- Dynamic Rendering using `.map()`
- Tailwind CSS Styling

## 🏗️ Project Structure

```

Section1
│
├── Navbar
│
└── Page1Content
│ ├── LeftContent
│ │ ├── HeroText
│ │ └── Arrow
│ │
│ └── RightContent
│ └── RightCard
│ └── RightCardContent

```

## 🔄 How Props Work

The parent component passes data to child components using props.

Example:

```jsx
<RightContent users={props.users} />
```

`RightContent` receives the `users` array and dynamically creates cards using `.map()`.

```jsx
{props.users.map((elem, idx) => (
  <RigthCard
    key={idx}
    color={elem.color}
    id={idx}
    img={elem.img}
    tag={elem.tag}
  />
))}
```

## 🧩 Components Used

| Component | Purpose |
|-----------|---------|
| Section1 | Main page container |
| Navbar | Top navigation section |
| Page1Content | Holds left and right content |
| LeftContent | Hero section |
| HeroText | Main heading and description |
| Arrow | Arrow icon |
| RightContent | Displays multiple cards |
| RigthCard | Individual card |
| RightCardContent | Card overlay content |

## 🛠️ Technologies Used

- React
- JavaScript (ES6)
- JSX
- Tailwind CSS
- Remix Icons

## 🎯 Learning Objectives

The goal of this project was to understand:

- How React components are divided into small reusable parts.
- How to pass data using props.
- How parent and child components communicate.
- How to render multiple components dynamically.
- How component composition improves code readability and maintainability.

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/your-repository-name.git
```

Go to the project folder:

```bash
cd your-repository-name
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

## 📌 Note

This project was created for learning purposes and is my first practice project focused on understanding React Props and Component-Based Architecture.

Future improvements may include:

- Responsive design
- Better animations
- API integration
- State management
- React Hooks implementation

---

### Author

**Sumedh Baviskar**

Java Full Stack Developer

Learning React by building reusable UI components.
