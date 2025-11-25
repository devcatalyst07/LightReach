export interface Question {
  id: number;
  text: string;
}

export interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href?: string;
  active?: boolean;
}

export interface ProjectItemProps {
  name: string;
  icon?: string;
  active?: boolean;
}

export interface QuestionItemProps {
  question: Question;
  index: number;
  isEditing: boolean;
  editText: string;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onTextChange: (text: string) => void;
}