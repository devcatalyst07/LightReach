import React from 'react';
import { QuestionItemProps } from '../../../types';

export const QuestionItem: React.FC<QuestionItemProps> = ({
  question,
  index,
  isEditing,
  editText,
  onEdit,
  onSave,
  onCancel,
  onTextChange
}) => {
  if (isEditing) {
    return (
      <div className="border-2 border-blue-500 rounded-lg p-4 bg-blue-50">
        <div className="flex items-start gap-3">
          <span className="text-sm text-gray-500 mt-1 font-medium">{index + 1}.</span>
          <textarea
            value={editText}
            onChange={(e) => onTextChange(e.target.value)}
            className="flex-1 text-sm text-gray-900 bg-white border border-gray-300 rounded px-2 py-1 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
            autoFocus
          />
        </div>
        <div className="flex justify-end gap-2 mt-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-4 py-2 text-sm text-white bg-black rounded-md hover:bg-gray-800 flex items-center gap-1"
          >
            Save <span className="text-xs"></span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onEdit}
      className="flex items-start gap-3 p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
    >
      <span className="text-sm text-gray-400 font-medium">{index + 1}.</span>
      <span className="flex-1 text-sm text-gray-900 leading-relaxed">{question.text}</span>
    </div>
  );
};