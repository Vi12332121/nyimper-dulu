'use client';

import React from 'react';
import SimpleEditor from 'react-simple-wysiwyg';

interface WysiwygEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const WysiwygEditor: React.FC<WysiwygEditorProps> = ({ value, onChange }) => {
  function handleOnChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    onChange(e.target.value);
  }

  return (
    <div className="bg-white rounded-md">
      <SimpleEditor
        value={value}
        onChange={handleOnChange}
        containerProps={{
          style: {
            border: '1px solid #e2e8f0',
            borderRadius: '0.375rem',
            minHeight: '200px',
          },
        }}
      />
    </div>
  );
};

export default WysiwygEditor;
