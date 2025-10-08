import React, { useState } from 'react';
import { useTemplates, useDeleteTemplate } from '../../hooks/useTemplates';
import { MessageSquare, MoreVertical, Edit, Trash2 } from 'lucide-react';
import { Template } from '../../services/templateApi';

interface TemplateLibraryProps {
  onEdit: (template: Template) => void;
}

const TemplateLibrary: React.FC<TemplateLibraryProps> = ({ onEdit }) => {
  const { data: templates, isLoading, isError } = useTemplates();
  const deleteTemplateMutation = useDeleteTemplate();
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      deleteTemplateMutation.mutate(id);
    }
  };

  if (isLoading) return <p>Loading templates...</p>;
  if (isError) return <p className="text-red-500">Error loading templates.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates?.map(template => (
        <div key={template.id_modele} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
              <MessageSquare className="h-8 w-8 text-blue-500" />
              <div className="relative">
                <button onClick={() => setActiveDropdown(activeDropdown === template.id_modele ? null : template.id_modele)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                  <MoreVertical size={16} />
                </button>
                {activeDropdown === template.id_modele && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-md shadow-lg z-10">
                    <button onClick={() => { onEdit(template); setActiveDropdown(null); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center">
                      <Edit size={16} className="mr-2"/> Edit
                    </button>
                    <button onClick={() => handleDelete(template.id_modele)} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600 flex items-center">
                      <Trash2 size={16} className="mr-2"/> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
            <h3 className="font-bold text-lg mt-2">{template.nom_modele}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-3">
              {template.contenu_modele}
            </p>
          </div>
          <div className="text-xs text-gray-400 mt-4">
            {/* Usage stats will go here */}
            <span>Used in 0 campaigns</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TemplateLibrary;