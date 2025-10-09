import React, { useState, useRef } from 'react';
import TemplateLibrary from '../components/templates/TemplateLibrary';
import TemplateEditor, { TemplateEditorHandles } from '../components/templates/TemplateEditor';
import { useCreateTemplate, useUpdateTemplate } from '../hooks/useTemplates';
import { Template } from '../services/templateApi';
import { Plus, X } from 'lucide-react';

const TemplatesPage: React.FC = () => {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

  const editorRef = useRef<TemplateEditorHandles>(null);
  const createTemplateMutation = useCreateTemplate();
  const updateTemplateMutation = useUpdateTemplate();

  const handleOpenCreate = () => {
    setEditingTemplate(null);
    setIsEditorOpen(true);
  };

  const handleOpenEdit = (template: Template) => {
    setEditingTemplate(template);
    setIsEditorOpen(true);
  };

  const handleCloseEditor = () => {
    setIsEditorOpen(false);
    setEditingTemplate(null);
  };

  const handleSave = () => {
    const templateData = editorRef.current?.getTemplateData();
    if (templateData) {
      if (editingTemplate) {
        // Update existing template
        updateTemplateMutation.mutate({ id: editingTemplate.id_modele, payload: templateData }, {
          onSuccess: () => handleCloseEditor(),
        });
      } else {
        // Create new template
        createTemplateMutation.mutate(templateData, {
          onSuccess: () => handleCloseEditor(),
        });
      }
    }
  };

  const isLoading = createTemplateMutation.isLoading || updateTemplateMutation.isLoading;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Template Library</h1>
        <button onClick={handleOpenCreate} className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700">
          <Plus size={20} className="mr-2" />
          Create Template
        </button>
      </div>

      <TemplateLibrary onEdit={handleOpenEdit} />

      {isEditorOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-xl font-bold">{editingTemplate ? 'Edit Template' : 'Create New Template'}</h3>
              <button onClick={handleCloseEditor}><X size={24} /></button>
            </div>
            <div className="p-6">
              <TemplateEditor ref={editorRef} template={editingTemplate} />
            </div>
            <div className="flex justify-end p-6 border-t">
              <button onClick={handleSave} disabled={isLoading} className="px-4 py-2 bg-blue-600 text-white rounded-md">
                {isLoading ? 'Saving...' : 'Save Template'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatesPage;