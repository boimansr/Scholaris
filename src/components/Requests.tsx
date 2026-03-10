import React from 'react';
import { motion } from 'motion/react';
import { 
  Stethoscope, 
  FileText, 
  Send, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Calendar as CalendarIcon
} from 'lucide-react';
import { ADMIN_WHATSAPP, MOCK_STUDENT } from '../constants';

const REQUEST_TYPES = [
  { id: 'sick', label: 'Sick Leave', icon: Stethoscope, color: 'text-red-600', bg: 'bg-red-50' },
  { id: 'permission', label: 'Permission', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { id: 'other', label: 'Other Needs', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
];

export default function Requests() {
  const [selectedType, setSelectedType] = React.useState('sick');
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    startDate: '',
    endDate: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const typeLabel = REQUEST_TYPES.find(t => t.id === selectedType)?.label || selectedType;
    const message = `*NEW REQUEST*\n\n` +
      `*Student:* ${MOCK_STUDENT.name}\n` +
      `*ID:* ${MOCK_STUDENT.id}\n` +
      `*Type:* ${typeLabel}\n` +
      `*Period:* ${formData.startDate} to ${formData.endDate}\n` +
      `*Reason:* ${formData.reason}`;

    const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 font-display">Requests & Leave</h1>
        <p className="text-gray-500 mt-2">Submit your sick leave or other administrative needs here.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider">Request Type</label>
                <div className="grid grid-cols-3 gap-4">
                  {REQUEST_TYPES.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                        selectedType === type.id 
                          ? 'border-indigo-600 bg-indigo-50/50' 
                          : 'border-gray-50 bg-gray-50/50 hover:border-gray-200'
                      }`}
                    >
                      <div className={`p-3 rounded-xl ${type.bg}`}>
                        <type.icon className={type.color} size={20} />
                      </div>
                      <span className={`text-xs font-bold ${selectedType === type.id ? 'text-indigo-600' : 'text-gray-500'}`}>
                        {type.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Start Date</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="date" 
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">End Date</label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="date" 
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Reason / Description</label>
                <textarea 
                  name="reason"
                  rows={4}
                  value={formData.reason}
                  onChange={handleInputChange}
                  placeholder="Please provide details about your request..."
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitted}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  isSubmitted 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle2 size={20} />
                    Submitted Successfully
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Status Section */}
        <div className="space-y-6">
          <div className="bg-indigo-50 p-6 rounded-[32px] border border-indigo-100">
            <div className="flex items-center gap-3 mb-3 text-indigo-600">
              <Clock size={20} />
              <h4 className="font-bold">Processing Time</h4>
            </div>
            <p className="text-xs text-indigo-700 leading-relaxed">
              Most requests are processed within 24-48 hours. You will receive a notification once your request is reviewed by the administration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
