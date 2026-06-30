import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, CheckCircle, ArrowRight, Info, AlertTriangle, Paperclip } from 'lucide-react';

interface RequestFormProps {
  onSubmitRequest: (requestData: {
    name: string;
    email: string;
    phone: string;
    projectType: string;
    budget: string;
    deadline: string;
    description: string;
    fileName?: string;
  }) => void;
}

export default function RequestForm({ onSubmitRequest }: RequestFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Logo Design',
    budget: '₹40,000 - ₹80,000',
    deadline: '',
    description: '',
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const projectTypes = [
    'Logo Design',
    'Brand Identity System',
    'Clothing Design (Streetwear)',
    'Clothing Design (Couture/Saree/Lehenga)',
    'Social Media Grid Suite',
    'Marketing Poster & Flyers',
    'Bespoke Business Illustration',
    'Custom Fashion Consultation Pack'
  ];

  const budgetTiers = [
    'Under ₹25,000',
    '₹25,000 - ₹40,000',
    '₹40,000 - ₹80,000',
    '₹80,000 - ₹2,00,000',
    '₹2,00,000 - ₹4,00,000',
    '₹4,00,000+'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Drag & Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.description) return;

    onSubmitRequest({
      ...formData,
      fileName: uploadedFile ? uploadedFile.name : undefined,
    });
    setIsSuccess(true);
  };

  return (
    <section id="custom-request-section" className="bg-brand-bg py-20 border-b border-brand-dark/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-brand-muted block mb-2">05 / Custom Commissions</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-brand-dark">Submit Custom Design Brief</h2>
          <div className="w-16 h-[1.5px] bg-brand-dark/25 mx-auto mt-4" />
          <p className="text-xs text-brand-muted max-w-md mx-auto mt-4 font-sans leading-relaxed">
            Provide details of your branding requirements or garment concepts. We will respond with an official quote within 24 hours.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-white border border-brand-dark/10 p-6 sm:p-10 rounded-none shadow-none"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. Basic Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Your Name *</label>
                    <input
                      id="req-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Email Address *</label>
                    <input
                      id="req-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@example.com"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Phone Number</label>
                    <input
                      id="req-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Project Type *</label>
                    <select
                      id="req-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark appearance-none font-sans"
                    >
                      {projectTypes.map((type, idx) => (
                        <option key={idx} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 2. Budget and Deadline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Estimated Budget *</label>
                    <select
                      id="req-budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    >
                      {budgetTiers.map((tier, idx) => (
                        <option key={idx} value={tier}>{tier}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Desired Deadline *</label>
                    <input
                      id="req-deadline"
                      type="date"
                      name="deadline"
                      required
                      value={formData.deadline}
                      onChange={handleInputChange}
                      className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark font-sans"
                    />
                  </div>
                </div>

                {/* 3. Project Brief description */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Project Description &amp; Details *</label>
                  <textarea
                    id="req-description"
                    name="description"
                    required
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Describe your design, branding motifs, colors to avoid, fabric specifications, t-shirt sizes, or reference details..."
                    className="w-full bg-brand-bg border border-brand-dark/15 rounded-none px-4 py-3 text-xs text-brand-dark focus:outline-none focus:border-brand-dark resize-none font-sans"
                  />
                </div>

                {/* 4. Drag & Drop File Upload */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-brand-orange mb-2 font-bold">Moodboards or Style References</label>
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={triggerFileSelect}
                    className={`border-2 border-dashed rounded-none p-8 flex flex-col items-center justify-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-brand-orange bg-brand-light/30'
                        : uploadedFile
                        ? 'border-brand-olive bg-brand-light/20'
                        : 'border-brand-dark/20 hover:border-brand-dark bg-brand-bg'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".png,.jpg,.jpeg,.pdf,.zip"
                    />

                    {uploadedFile ? (
                      <div className="text-center space-y-2">
                        <Paperclip className="w-8 h-8 text-brand-olive mx-auto" />
                        <p className="text-sm font-semibold text-brand-dark">{uploadedFile.name}</p>
                        <p className="text-[10px] font-mono text-brand-muted">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • Ready to Upload
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedFile(null);
                          }}
                          className="text-[10px] font-mono font-bold uppercase text-brand-orange underline tracking-wider mt-2 cursor-pointer"
                        >
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <div className="text-center space-y-2">
                        <Upload className="w-8 h-8 text-brand-muted mx-auto" />
                        <p className="text-xs font-semibold text-brand-dark">Drag &amp; Drop reference design or browse</p>
                        <p className="text-[10px] font-mono text-brand-muted">Supports PNG, JPG, PDF or ZIP (Max 10MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Notes and CTA Button */}
                <div className="border-t border-brand-dark/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-brand-muted font-sans">
                    <Info className="w-4 h-4 text-brand-orange" />
                    <span>Your brief will be processed securely on our local node.</span>
                  </div>
                  <button
                    id="submit-request-btn"
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-dark text-white font-mono font-bold text-[10px] uppercase tracking-widest px-6 py-4 hover:bg-brand-orange transition-colors rounded-none cursor-pointer"
                  >
                    Submit Design Brief
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border border-brand-orange p-8 sm:p-12 text-center rounded-none shadow-none"
            >
              <div className="w-16 h-16 bg-brand-light border border-brand-dark/10 rounded-none flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-brand-orange" />
              </div>
              <h3 className="text-2xl font-serif text-brand-dark mb-2 font-medium">Brief Received!</h3>
              <p className="text-xs text-brand-muted max-w-md mx-auto mb-6 font-sans leading-relaxed">
                Thank you, <span className="font-semibold text-brand-dark">{formData.name}</span>. Your creative commission brief for <strong className="text-brand-orange">{formData.projectType}</strong> was logged successfully.
              </p>

              <div className="bg-brand-bg border border-brand-dark/10 p-5 max-w-sm mx-auto text-left space-y-2.5 mb-8 text-xs text-brand-muted rounded-none font-sans">
                <div><span className="font-semibold text-brand-dark">Project:</span> {formData.projectType}</div>
                <div><span className="font-semibold text-brand-dark">Budget:</span> {formData.budget}</div>
                <div><span className="font-semibold text-brand-dark">Deadline:</span> {formData.deadline}</div>
                {uploadedFile && <div><span className="font-semibold text-brand-dark">File attached:</span> {uploadedFile.name}</div>}
                <div className="flex items-center gap-2 pt-1"><span className="font-semibold text-brand-dark">Project Status:</span> <span className="px-2.5 py-0.5 bg-brand-light text-brand-orange border border-brand-dark/10 font-mono text-[9px] uppercase font-bold">Under Review</span></div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button
                  id="reset-form-btn"
                  onClick={() => {
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      projectType: 'Logo Design',
                      budget: '₹40,000 - ₹80,000',
                      deadline: '',
                      description: '',
                    });
                    setUploadedFile(null);
                    setIsSuccess(false);
                  }}
                  className="px-5 py-3 rounded-none border border-brand-dark/15 bg-brand-bg text-[10px] font-mono font-bold uppercase tracking-widest text-brand-dark hover:bg-brand-light transition-colors cursor-pointer"
                >
                  Submit Another Brief
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
