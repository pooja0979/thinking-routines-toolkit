import React, { useState } from 'react';
import { CommunityPost, MediaItem, MediaType } from '../types';

interface UploadFormProps {
  onSubmit: (postData: Omit<CommunityPost, 'id' | 'reactions' | 'comments' | 'author' | 'timestamp'>) => void;
  onCancel: () => void;
  existingPost?: CommunityPost;
}

const UploadForm: React.FC<UploadFormProps> = ({ onSubmit, onCancel, existingPost }) => {
  const [subject, setSubject] = useState(existingPost?.subject || '');
  const [topic, setTopic] = useState(existingPost?.topic || '');
  const [explanation, setExplanation] = useState(existingPost?.explanation || '');
  const [media, setMedia] = useState<MediaItem[]>(existingPost?.media.length ? existingPost.media : [{ type: MediaType.Image, url: '' }]);

  const handleMediaChange = (index: number, field: keyof MediaItem, value: string) => {
    const newMedia = [...media];
    (newMedia[index] as any)[field] = value;
    if (field === 'type' && value === MediaType.File && !newMedia[index].name) {
      newMedia[index].name = 'New File';
    }
    setMedia(newMedia);
  };

  const addMediaField = () => {
    setMedia([...media, { type: MediaType.Image, url: '' }]);
  };
  
  const removeMediaField = (index: number) => {
    setMedia(media.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !topic) {
      alert('Please fill out the Subject and Topic fields.');
      return;
    }
    const filteredMedia = media.filter(m => m.url.trim() !== '');
    onSubmit({ subject, topic, explanation, media: filteredMedia });
  };
  
  const inputClasses = "mt-1 block w-full px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition";

  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl border border-gray-200">
      <h2 className="text-3xl font-bold text-brand-dark-blue mb-6 border-b-2 border-brand-cyan pb-3">
        {existingPost ? 'Edit Your Post' : 'Share Your Experience'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-brand-text">Subject*</label>
            <input type="text" id="subject" value={subject} onChange={e => setSubject(e.target.value)} className={inputClasses} placeholder="e.g., Science, History" required />
          </div>
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-brand-text">Topic*</label>
            <input type="text" id="topic" value={topic} onChange={e => setTopic(e.target.value)} className={inputClasses} placeholder="e.g., Photosynthesis, The Cold War" required />
          </div>
        </div>

        <div>
          <label htmlFor="explanation" className="block text-sm font-medium text-brand-text">Explanation (Optional)</label>
          <textarea id="explanation" value={explanation} onChange={e => setExplanation(e.target.value)} rows={5} className={inputClasses} placeholder="Tell us how it went! What were the successes? What were the challenges?"></textarea>
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-text mb-2">Attached Media</label>
          <div className="space-y-4">
            {media.map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center gap-2 p-3 bg-gray-50 rounded-lg border">
                <select value={item.type} onChange={e => handleMediaChange(index, 'type', e.target.value)} className="px-3 py-2 border border-gray-300 rounded-md">
                  <option value={MediaType.Image}>Image</option>
                  <option value={MediaType.File}>File</option>
                </select>
                <input type="text" value={item.url} onChange={e => handleMediaChange(index, 'url', e.target.value)} placeholder="https://imgur.com/your-image.jpg or /path/to/file.pdf" className={`${inputClasses} mt-0 flex-grow`} />
                {item.type === MediaType.File && (
                  <input type="text" value={item.name || ''} onChange={e => handleMediaChange(index, 'name', e.target.value)} placeholder="File Name (e.g., Lesson Plan.pdf)" className={`${inputClasses} mt-0`} />
                )}
                {media.length > 0 && (
                    <button type="button" onClick={() => removeMediaField(index)} className="text-red-500 hover:text-red-700 font-bold p-2 disabled:opacity-50 text-sm">
                      Remove
                    </button>
                )}
              </div>
            ))}
          </div>
          <button type="button" onClick={addMediaField} className="mt-4 text-sm font-semibold text-brand-cyan hover:text-brand-dark-blue">+ Add another file or image</button>
          <p className="text-xs text-gray-500 mt-1">Please upload your media to a service like Imgur (for images) or a file host and paste the direct link here.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-gray-200">
            <button type="submit" className="w-full px-6 py-3 bg-brand-cyan text-white font-bold rounded-lg shadow-md hover:bg-brand-dark-blue transform hover:scale-105 transition-all duration-300">
                {existingPost ? 'Save Changes' : 'Submit Post'}
            </button>
            <button type="button" onClick={onCancel} className="w-full px-6 py-3 bg-gray-200 text-brand-dark-blue font-bold rounded-lg hover:bg-gray-300 transition-colors">
                Cancel
            </button>
        </div>
      </form>
    </div>
  );
};

export default UploadForm;