import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Question } from '../../../types';
import { QuestionItem } from './QuestionItem';

export const QuestionsPanel: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([
    { id: 1, text: "How is the new pricing for baked.design perceived by startup founders?" },
    { id: 2, text: "Is the value proposition of the new 'Pro' tier clear?" },
    { id: 3, text: "What are the main points of confusion or criticism regarding the new pricing?" },
    { id: 4, text: "How does our new pricing compare to agencies like MetaLab?" },
    { id: 5, text: "Are customers mentioning features they feel are missing from the tiers?" }
  ]);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const handleSave = () => {
    if (editingId !== null) {
      setQuestions(questions.map(q => 
        q.id === editingId ? { ...q, text: editText } : q
      ));
      setEditingId(null);
      setEditText("");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditText("");
  };

  const addQuestion = () => {
    const newId = Math.max(...questions.map(q => q.id), 0) + 1;
    const newQuestion = { id: newId, text: "" };
    setQuestions([...questions, newQuestion]);
    setEditingId(newId);
    setEditText("");
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-6">
        <span className="text-xs text-gray-500">Click on a question to edit it</span>
      </div>

      <div className="space-y-2">
        {questions.map((question, index) => (
          <QuestionItem
            key={question.id}
            question={question}
            index={index}
            isEditing={editingId === question.id}
            editText={editText}
            onEdit={() => handleEdit(question.id, question.text)}
            onSave={handleSave}
            onCancel={handleCancel}
            onTextChange={setEditText}
          />
        ))}
      </div>

      <button
        onClick={addQuestion}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mt-4 px-3 py-2 hover:bg-gray-50 rounded-md transition-colors"
      >
        <Plus size={16} />
        <span>Add question</span>
      </button>
    </div>
  );
};
