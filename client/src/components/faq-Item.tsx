import { ChevronRight } from "lucide-react";
import { useState } from "react";

const FAQItem = ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left"
      >
        <span className="font-medium text-gray-800">{question}</span>
        <ChevronRight
          className={`w-5 h-5 transform transition-transform duration-200 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </button>
      {isOpen && (
        <p className="mt-3 text-sm text-gray-600 transition-all duration-200">
          {answer}
        </p>
      )}
    </div>
  );
};

export default FAQItem;
