import { useLocation, Link } from "react-router-dom";

function Review() {
  const location = useLocation();
  const { answers } = location.state || { answers: [] };

  return (
    <div className="review__main">
      <h1>Javoblarni ko‘rib chiqish</h1>

      {answers.map((item, index) => (
        <div
          key={index}
          className={`review__item ${
            item.isCorrect ? "correct" : "incorrect"
          }`}
        >
          <h3>
            {index + 1}. {item.question}
          </h3>
          <p>
            Sizning javobingiz: {item.selectedAnswer}{" "}
            {item.isCorrect ? "✅" : "❌"}
          </p>
          {!item.isCorrect && <p>To‘g‘ri javob: {item.correctAnswer}</p>}
        </div>
      ))}

      <Link to="/" className="btn">
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}

export default Review;
