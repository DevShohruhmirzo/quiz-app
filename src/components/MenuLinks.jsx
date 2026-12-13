import React from "react";
import { Link } from "react-router-dom";
import { quizzes } from "../data/data.js"; // <-- static data import

function MenuLinks() {
  return (
    <div>
      <div className="menu__lists">
        {quizzes.map((item) => (
          <Link
            to={`quiz/${item.title}`}
            key={item.title}
            className="logo__header"
          >
            <span>{item.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MenuLinks;
