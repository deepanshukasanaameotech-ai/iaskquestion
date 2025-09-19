import React, { useState } from 'react';
import { questions } from "./EasyLevelQuestions";
import './EasyLevel.css'

export default function EasyLevel() {
    const [step, setStep] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState("");

    const handleAnswer = () => {
        if (selected === questions[step].correct) {
            setScore(score + 1);
        }
        setSelected("");
        setStep(step + 1);
    };

    if (step >= questions.length) {
        return (
            <div className="EasyLevelContainer">
                <h2>Quiz Finished 🎉</h2>
                <p>Your Score: {score} / {questions.length}</p>
            </div>
        );
    }

    return (

        <div className="EasyLevelContainer">
            <h1>Desi Music & Artists</h1>
            <div className='EasyLevelQuestionContainer'>
                <h3>Q{questions[step].id}. {questions[step].question}</h3>
                <ul>
                    {questions[step].options.map((opt, i) => (
                        <li key={i}>
                            <label>
                                <input
                                    type="radio"
                                    name="answer"
                                    value={opt}
                                    checked={selected === opt}
                                    onChange={(e) => setSelected(e.target.value)}
                                />
                                {opt}
                            </label>
                        </li>
                    ))}
                </ul>
                <button disabled={!selected} onClick={handleAnswer}>
                    {step === questions.length - 1 ? "Finish" : "Next"}
                </button>
            </div>
        </div>
    );
}