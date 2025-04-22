import React from "react";
import { Link } from "react-router";

const blogs = [
  {
    id: 1,
    question: "What is useState and how does it work in React?",
    answer:
      "useState is a React Hook that lets you add state to functional components. It returns an array with two values: the current state and a function to update it. When you call the update function, React re-renders the component with the new state value.",
      Date: "20-10-2024",
  },
  {
    id: 2,
    question: "What is the purpose of useEffect in React?",
    answer:
      "useEffect is used to perform side effects in a component such as fetching data, updating the DOM, or setting up a subscription. It runs after the component renders and can optionally depend on certain variables to trigger again.",
      Date: "20-10-2024",
  },
  {
    id: 3,
    question: "What is a custom hook in React and when should you use one?",
    answer:
      "A custom hook is a reusable function that uses built-in hooks to encapsulate component logic. You should use one when multiple components share the same logic, like form handling, authentication, or fetching data.",
      Date: "20-11-2024",
  },
  {
    id: 4,
    question: "Difference between controlled and uncontrolled components. Which one is better?",
    answer:
      "Controlled components are those where form data is handled by React state, while uncontrolled components manage their own state using the DOM. Controlled components provide more control and validation, so they are generally preferred in modern React apps.",
      Date: "10-12-2024",
  },
  
  {
    id: 5,
    question: "Tell us something about useFormStatus() in React.",
    answer:
      "useFormStatus() is a hook from React's experimental form actions API, mainly used with Server Actions. It returns the status of a form like 'pending', which helps in showing loaders or disabling buttons during form submission.",
      Date: "20-10-2024",
  },
];

const Blogs = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 md:px-16 py-10">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">My Blogs</h1>
      <p className="text-xl font-semibold text-center mb-8 text-gray-800 px-10">let's explore some basic concept that will make you a good developer</p>
      <div className=" space-y-8 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-gray-300 p-6 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
          >
            <h2 className="text-xl font-bold mb-3">{blog.question}</h2>
            <p className="text-gray-700 leading-relaxed text-xl"><span className="text-indigo-600 text-lg font-semibold">answer:</span> <br /> {blog.answer}</p>
            <p className="mt-2 font-semibold"> date: {blog.Date}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-12">
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition-all duration-300"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default Blogs;
