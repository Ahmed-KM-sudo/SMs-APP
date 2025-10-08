import React, { useState, useRef, useImperativeHandle, forwardRef, useEffect } from 'react';
import { Template } from '../../services/templateApi';

const SMS_LIMIT = 160;
const SMS_LIMIT_UNICODE = 70;

// A simple component to insert variables, can be expanded
const VariableInserter: React.FC<{ onInsert: (variable: string) => void }> = ({ onInsert }) => (
  <div className="flex space-x-2 my-2">
    <button onClick={() => onInsert('{{nom}}')} className="px-2 py-1 bg-gray-200 text-sm rounded">Nom</button>
    <button onClick={() => onInsert('{{prenom}}')} className="px-2 py-1 bg-gray-200 text-sm rounded">Prénom</button>
  </div>
);

export interface TemplateEditorHandles {
  getTemplateData: () => { nom_modele: string, contenu_modele: string } | null;
}

interface TemplateEditorProps {
  template?: Template | null;
}

const TemplateEditor = forwardRef<TemplateEditorHandles, TemplateEditorProps>(({ template }, ref) => {
  const [content, setContent] = useState('');
  const [name, setName] = useState('');
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (template) {
      setName(template.nom_modele);
      setContent(template.contenu_modele);
    } else {
      setName('');
      setContent('');
    }
  }, [template]);

  useImperativeHandle(ref, () => ({
    getTemplateData: () => {
      if (!name.trim()) {
        alert("Template name is required.");
        return null;
      }
      return { nom_modele: name, contenu_modele: content };
    }
  }));

  const handleInsertVariable = (variable: string) => {
    const { current: textArea } = textAreaRef;
    if (!textArea) return;

    const start = textArea.selectionStart;
    const end = textArea.selectionEnd;
    const newContent = content.substring(0, start) + variable + content.substring(end);

    setContent(newContent);
    setTimeout(() => {
      textArea.focus();
      textArea.selectionStart = textArea.selectionEnd = start + variable.length;
    }, 0);
  };

  const charCount = content.length;
  const isUnicode = /[^\x00-\x7F]/.test(content);
  const limit = isUnicode ? SMS_LIMIT_UNICODE : SMS_LIMIT;
  const segments = Math.ceil(charCount / limit) || 1;

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="template_name" className="block text-sm font-medium">Template Name</label>
        <input
          type="text"
          id="template_name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mt-1 border rounded-md"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Message Content</label>
        <VariableInserter onInsert={handleInsertVariable} />
        <textarea
          ref={textAreaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={6}
          className="w-full p-2 mt-1 border rounded-md font-mono"
          placeholder="Type your message here..."
        />
        <div className="text-right text-sm text-gray-500">
          {charCount} / {limit * segments} characters | {segments} SMS
        </div>
      </div>
    </div>
  );
});

export default TemplateEditor;