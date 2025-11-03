import { FaCheckCircle } from "react-icons/fa";
import useQuizStore from "../store/UseQuizeStore";

const SideBar = () => {
    const { questions, currentQuestion, showScore } = useQuizStore();

    return (
        <div className="w-1/4 bg-gray-100 p-4">
            <h2 className="text-xl font-bold mb-4">Quiz Progress</h2>

            <ul>
                {questions.map((_, index) => (
                    <li key={index} className="mb-2 flex items-center">
                        <FaCheckCircle
                            className={`mr-2 ${currentQuestion >= index || showScore
                                    ? "text-gray-500"
                                    : "text-gray-300"
                                }`}
                        />
                        <span className="text-sm font-medium">
                            Question {index + 1}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SideBar;
