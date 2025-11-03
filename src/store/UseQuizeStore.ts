import { create } from "zustand";

type Question = {
    question: string;
    options: string[];
    correctAnswers: number;
};

interface QuizState {
    currentQuestion: number;
    answers: (number | null)[];
    score: number;
    showScore: boolean;
    questions: Question[];
    selectAnswer: (optionIndex: number) => void;
    nextQuestion: () => void;
    prevQuestion: () => void;
    resetQuiz: () => void;
}

const useQuizStore = create<QuizState>((set) => {
    const questions: Question[] = [
        {
            question: "What does CSS stand for?",
            options: [
                "Computer Style Sheets",
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Colorful Style Sheets",
            ],
            correctAnswers: 2,
        },
        {
            question: "Which protocol is commonly used for secure communication over the internet?",
            options: ["HTTPS", "FTP", "HTTP", "SMTP"],
            correctAnswers: 0,
        },
        {
            question: "Which hook is used to manage local state in React?",
            options: ["useEffect", "useState", "useMemo", "useRef"],
            correctAnswers: 1,
        },
        {
            question: "What is Zustand primarily used for?",
            options: [
                "Styling React components",
                "Managing global state",
                "Making API requests",
                "Building backend servers",
            ],
            correctAnswers: 1,
        },
        {
            question: "In Zustand, which function creates a new store?",
            options: ["makeStore", "create", "newStore", "initStore"],
            correctAnswers: 1,
        },
        {
            question: "Which middleware in Zustand saves the store to localStorage?",
            options: ["logger", "persist", "devtools", "subscribeWithSelector"],
            correctAnswers: 1,
        },
        {
            question: "What is the purpose of React’s useEffect hook?",
            options: [
                "Manage component state",
                "Perform side effects in components",
                "Render JSX",
                "Define styles",
            ],
            correctAnswers: 1,
        },
        {
            question: "Which JavaScript method converts a JSON string into an object?",
            options: [
                "JSON.toObject()",
                "JSON.parse()",
                "JSON.stringify()",
                "JSON.convert()",
            ],
            correctAnswers: 1,
        },
        {
            question: "Which middleware is used in Zustand to debug state changes?",
            options: ["persist", "logger", "devtools", "immer"],
            correctAnswers: 2,
        },
        {
            question: "What is the correct way to install Zustand using npm?",
            options: [
                "npm install zustand",
                "npm add global zustand",
                "npm get zustand",
                "npm install useZustand",
            ],
            correctAnswers: 0,
        },
    ];

    return {
        currentQuestion: 0,
        answers: Array(questions.length).fill(null),
        score: 0,
        showScore: false,
        questions,

        selectAnswer: (optionIndex) =>
            set((state) => {
                const answers = [...state.answers];
                answers[state.currentQuestion] = optionIndex;
                return { answers };
            }),

        nextQuestion: () =>
            set((state) => {
                const isLastQuestion = state.currentQuestion === state.questions.length - 1;

                if (isLastQuestion) {
                    let score = 0;
                    state.questions.forEach((question, index) => {
                        if (state.answers[index] === question.correctAnswers) score++;
                    });
                    return { showScore: true, score };
                }

                return { currentQuestion: state.currentQuestion + 1 };
            }),

        prevQuestion: () =>
            set((state) => ({
                currentQuestion: Math.max(state.currentQuestion - 1, 0),
            })),

        resetQuiz: () =>
            set(() => ({
                currentQuestion: 0,
                answers: Array(questions.length).fill(null),
                score: 0,
                showScore: false,
            })),
    };
});

export default useQuizStore;
