import { useState } from 'react';
import { cn } from './utils/cn';
import { templates } from './data/templates';
import { stamps } from './data/stamps';
import { fonts } from './data/fonts';

interface PostcardElement {
  id: string;
  type: 'stamp' | 'postmark' | 'text' | 'image';
  x: number;
  y: number;
  content: string;
  style?: Record<string, string>;
}

export default function App() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [selectedStamp, setSelectedStamp] = useState(stamps[0]);
  const [selectedFont, setSelectedFont] = useState(fonts[0]);
  const [elements, setElements] = useState<PostcardElement[]>([]);
  const [message, setMessage] = useState('');
  const [sender, setSender] = useState('');
  const [recipient, setRecipient] = useState('');
  const [postmarkDate, setPostmarkDate] = useState(new Date().toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  }));
  const [postmarkLocation, setPostmarkLocation] = useState('New York, NY');
  const [dragging, setDragging] = useState<string | null>(null);

  const addElement = (type: PostcardElement['type']) => {
    const newElement: PostcardElement = {
      id: `${type}-${Date.now()}`,
      type,
      x: 50 + Math.random() * 100,
      y: 50 + Math.random() * 100,
      content: type === 'stamp' ? selectedStamp.name : 
               type === 'postmark' ? `${postmarkDate} | ${postmarkLocation}` :
               type === 'text' ? 'Your message here' : '',
      style: type === 'stamp' ? { width: '60px', height: '75px' } : 
             type === 'postmark' ? { width: '100px', height: '100px' } : {}
    };
    setElements([...elements, newElement]);
  };

  const updateElement = (id: string, updates: Partial<PostcardElement>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
  };

  const handleMouseDown = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setDragging(id);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    updateElement(dragging, { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleMouseUp = () => {
    setDragging(null);
  };

  return (
    <div className="min-h-screen bg-amber-50" style={{ fontFamily: selectedFont.family }}>
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-800 to-amber-900 text-amber-50 py-4 px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold tracking-wide">Retro Postcard Designer</h1>
          </div>
          <button 
            onClick={() => window.print()}
            className="bg-amber-100 text-amber-800 px-4 py-2 rounded-lg font-semibold hover:bg-amber-200 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Postcard
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Tools */}
          <div className="space-y-6">
            {/* Templates */}
            <div className="bg-white rounded-xl shadow-md p-4 border border-amber-200">
              <h2 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
                Templates
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {templates.map((template: typeof templates[0]) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={cn(
                      "h-20 rounded-lg border-2 transition-all hover:scale-105",
                      selectedTemplate.id === template.id 
                        ? "border-amber-600 ring-2 ring-amber-300" 
                        : "border-gray-300"
                    )}
                    style={{ background: template.preview }}
                    title={template.name}
                  />
                ))}
              </div>
            </div>

            {/* Stamps */}
            <div className="bg-white rounded-xl shadow-md p-4 border border-amber-200">
              <h2 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Stamps
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {stamps.map((stamp: typeof stamps[0]) => (
                  <button
                    key={stamp.id}
                    onClick={() => setSelectedStamp(stamp)}
                    className={cn(
                      "p-2 rounded-lg border-2 transition-all hover:scale-105",
                      selectedStamp.id === stamp.id 
                        ? "border-amber-600 ring-2 ring-amber-300" 
                        : "border-gray-300"
                    )}
                    title={stamp.name}
                  >
                    <div className="w-full aspect-[3/4] rounded" style={{ background: stamp.preview }} />
                  </button>
                ))}
              </div>
              <button
                onClick={() => addElement('stamp')}
                className="w-full mt-3 bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
              >
                Add Stamp
              </button>
            </div>

            {/* Postmarks */}
            <div className="bg-white rounded-xl shadow-md p-4 border border-amber-200">
              <h2 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Postmarks
              </h2>
              <div className="space-y-2">
                <input
                  type="text"
                  value={postmarkDate}
                  onChange={(e) => setPostmarkDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Date"
                />
                <input
                  type="text"
                  value={postmarkLocation}
                  onChange={(e) => setPostmarkLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Location"
                />
              </div>
              <button
                onClick={() => addElement('postmark')}
                className="w-full mt-3 bg-amber-600 text-white py-2 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
              >
                Add Postmark
              </button>
            </div>
          </div>

          {/* Center - Postcard Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-4 border border-amber-200">
              <h2 className="text-lg font-bold text-amber-900 mb-3">Your Postcard</h2>
              
              {/* Postcard */}
              <div 
                className="relative w-full aspect-[3/2] rounded-lg overflow-hidden shadow-xl cursor-move"
                style={{ background: selectedTemplate.full }}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              >
                {/* Address Lines */}
                <div className="absolute left-4 top-4 right-4 bottom-4 flex">
                  {/* Left side - Message */}
                  <div className="flex-1 border-r-2 border-dashed border-amber-800/30 p-4">
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-amber-800/70 block mb-1">To:</label>
                        <input
                          type="text"
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          className="w-full bg-transparent border-b border-amber-800/30 text-amber-900 placeholder-amber-800/40 focus:outline-none focus:border-amber-600"
                          placeholder="Recipient's Name"
                          style={{ fontFamily: selectedFont.family }}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-amber-800/70 block mb-1">Message:</label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full bg-transparent border-b border-amber-800/30 text-amber-900 placeholder-amber-800/40 focus:outline-none focus:border-amber-600 resize-none"
                          rows={4}
                          placeholder="Write your message here..."
                          style={{ fontFamily: selectedFont.family }}
                        />
                      </div>
                      <div>
                        <label className="text-xs text-amber-800/70 block mb-1">From:</label>
                        <input
                          type="text"
                          value={sender}
                          onChange={(e) => setSender(e.target.value)}
                          className="w-full bg-transparent border-b border-amber-800/30 text-amber-900 placeholder-amber-800/40 focus:outline-none focus:border-amber-600"
                          placeholder="Your Name"
                          style={{ fontFamily: selectedFont.family }}
                        />
                      </div>
                    </div>
                  </div>
                  
                  {/* Right side - Stamps & Elements */}
                  <div className="flex-1 p-4 relative">
                    {/* Draggable Elements */}
                    {elements.map((element) => (
                      <div
                        key={element.id}
                        className={cn(
                          "absolute cursor-move group",
                          element.type === 'stamp' && "w-[60px] h-[75px]",
                          element.type === 'postmark' && "w-[100px] h-[100px]"
                        )}
                        style={{ 
                          left: `${element.x}%`, 
                          top: `${element.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                        onMouseDown={(e) => handleMouseDown(element.id, e)}
                      >
                        {element.type === 'stamp' && (
                          <div 
                            className="w-full h-full rounded border-2 border-dashed border-amber-900/20 p-1 relative"
                            style={{ background: selectedStamp.full }}
                          >
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-white text-[8px] font-bold drop-shadow-lg text-center px-1">
                                {selectedStamp.name}
                              </span>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); removeElement(element.id); }}
                              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        )}
                        {element.type === 'postmark' && (
                          <div 
                            className="w-full h-full rounded-full border-4 border-dashed border-amber-900/20 flex items-center justify-center relative"
                            style={{ 
                              background: `radial-gradient(circle, transparent 30%, rgba(139, 69, 19, 0.1) 70%)`,
                              borderStyle: 'solid'
                            }}
                          >
                            <div className="text-center">
                              <div className="text-[8px] font-bold text-amber-900/70">{postmarkDate}</div>
                              <div className="text-[6px] text-amber-900/70">{postmarkLocation}</div>
                            </div>
                            <button
                              onClick={(e) => { e.stopPropagation(); removeElement(element.id); }}
                              className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            >
                              ×
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Decorative corner */}
                    <div className="absolute bottom-2 right-2 text-[10px] text-amber-800/40">
                      ✉ Postcard
                    </div>
                  </div>
                </div>
              </div>

              {/* Font Selection */}
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-amber-900 mb-2">Handwritten Fonts</h3>
                <div className="flex flex-wrap gap-2">
                  {fonts.map((font: typeof fonts[0]) => (
                    <button
                      key={font.id}
                      onClick={() => setSelectedFont(font)}
                      className={cn(
                        "px-4 py-2 rounded-lg border-2 transition-all hover:scale-105",
                        selectedFont.id === font.id 
                          ? "border-amber-600 bg-amber-50 ring-2 ring-amber-300" 
                          : "border-gray-300 bg-white"
                      )}
                      style={{ fontFamily: font.family }}
                    >
                      {font.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-4 bg-amber-100 rounded-xl p-4 border border-amber-200">
              <h3 className="font-bold text-amber-900 mb-2">💡 Tips</h3>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• Click "Add Stamp" or "Add Postmark" to place elements</li>
                <li>• Drag elements to reposition them on the postcard</li>
                <li>• Hover over elements and click × to remove them</li>
                <li>• Type in the address fields to customize your message</li>
                <li>• Choose different fonts for your handwritten style</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
