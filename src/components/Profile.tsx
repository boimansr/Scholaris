import React from 'react';
import { motion } from 'motion/react';
import { 
  Camera, 
  Mail, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  QrCode,
  Edit3,
  ExternalLink,
  CheckCircle2,
  X,
  Lock,
  Bell,
  Eye,
  RefreshCw,
  Languages
} from 'lucide-react';
import { MOCK_STUDENT } from '../constants';
import { useSettings } from '../contexts/SettingsContext';
import { Language } from '../translations';

export default function Profile() {
  const { language, setLanguage, t } = useSettings();
  const [activeModal, setActiveModal] = React.useState<string | null>(null);
  
  // Contact Info State with 3-change limit
  const [contactInfo, setContactInfo] = React.useState(() => {
    const saved = localStorage.getItem('student_contact_info');
    return saved ? JSON.parse(saved) : {
      email: MOCK_STUDENT.email,
      phone: '+1 (555) 012-3456',
      address: '123 Education Ave, Boston'
    };
  });

  const [changesRemaining, setChangesRemaining] = React.useState(() => {
    const saved = localStorage.getItem('contact_changes_remaining');
    return saved !== null ? parseInt(saved) : 3;
  });

  const [editForm, setEditForm] = React.useState(contactInfo);

  // Settings State
  const [notifications, setNotifications] = React.useState(() => {
    const saved = localStorage.getItem('notification_settings');
    return saved ? JSON.parse(saved) : { email: true, push: true, sms: false };
  });
  const [privacy, setPrivacy] = React.useState(() => {
    const saved = localStorage.getItem('privacy_settings');
    return saved ? JSON.parse(saved) : { profilePublic: true, showGrades: false, shareData: true };
  });

  const handleSaveContact = () => {
    if (changesRemaining > 0) {
      const newChanges = changesRemaining - 1;
      setContactInfo(editForm);
      setChangesRemaining(newChanges);
      localStorage.setItem('student_contact_info', JSON.stringify(editForm));
      localStorage.setItem('contact_changes_remaining', newChanges.toString());
      setActiveModal(null);
    }
  };

  const Modal = ({ title, children, onClose }: { title: string, children: React.ReactNode, onClose: () => void }) => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900 font-display">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-8">
          {children}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {activeModal === 'password' && (
        <Modal title="Change Password" onClose={() => setActiveModal(null)}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Current Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">New Password</label>
              <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button 
              onClick={() => setActiveModal(null)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all mt-4"
            >
              Update Password
            </button>
          </div>
        </Modal>
      )}

      {activeModal === 'contact_edit' && (
        <Modal title="Edit Contact Details" onClose={() => setActiveModal(null)}>
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl mb-4">
              <p className="text-xs font-bold text-amber-700 flex items-center gap-2">
                <Bell size={14} />
                {changesRemaining} changes remaining
              </p>
              <p className="text-[10px] text-amber-600 mt-1">
                You can only change your contact details 3 times in total.
              </p>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Email Address</label>
              <input 
                type="email" 
                value={editForm.email} 
                onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Phone Number</label>
              <input 
                type="text" 
                value={editForm.phone} 
                onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Home Address</label>
              <input 
                type="text" 
                value={editForm.address} 
                onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
            <button 
              onClick={handleSaveContact}
              disabled={changesRemaining === 0}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Changes ({changesRemaining})
            </button>
          </div>
        </Modal>
      )}

      {activeModal === 'edit' && (
        <Modal title="Edit Profile" onClose={() => setActiveModal(null)}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Full Name</label>
              <input type="text" defaultValue={MOCK_STUDENT.name} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Email Address</label>
              <input type="email" defaultValue={MOCK_STUDENT.email} className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" />
            </div>
            <button 
              onClick={() => setActiveModal(null)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all mt-4"
            >
              Save Changes
            </button>
          </div>
        </Modal>
      )}

      {activeModal === 'notifications' && (
        <Modal title="Notification Preferences" onClose={() => setActiveModal(null)}>
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <span className="text-sm font-bold text-gray-900 capitalize">{key} Notifications</span>
                <button 
                  onClick={() => {
                    const newSettings = { ...notifications, [key]: !value };
                    setNotifications(newSettings);
                    localStorage.setItem('notification_settings', JSON.stringify(newSettings));
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative ${value ? 'bg-indigo-600' : 'bg-gray-300'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${value ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            ))}
            <button 
              onClick={() => setActiveModal(null)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all mt-4"
            >
              Save Preferences
            </button>
          </div>
        </Modal>
      )}

      {activeModal === 'privacy' && (
        <Modal title={t('privacySettings')} onClose={() => setActiveModal(null)}>
          <div className="space-y-4">
            {[
              { id: 'profilePublic', label: 'Public Profile', desc: 'Allow others to find your profile.' },
              { id: 'showGrades', label: 'Show Grades', desc: 'Display grades on your public profile.' },
              { id: 'shareData', label: 'Share Analytics', desc: 'Share usage data to improve the app.' }
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div>
                  <p className="text-sm font-bold text-gray-900">{item.label}</p>
                  <p className="text-[10px] text-gray-500">{item.desc}</p>
                </div>
                <button 
                  onClick={() => {
                    const newSettings = { ...privacy, [item.id]: !privacy[item.id as keyof typeof privacy] };
                    setPrivacy(newSettings);
                    localStorage.setItem('privacy_settings', JSON.stringify(newSettings));
                  }}
                  className={`w-12 h-6 rounded-full transition-colors relative ${privacy[item.id as keyof typeof privacy] ? 'bg-indigo-600' : 'bg-gray-300'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${privacy[item.id as keyof typeof privacy] ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            ))}
            <button 
              onClick={() => setActiveModal(null)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all mt-4"
            >
              {t('save')}
            </button>
          </div>
        </Modal>
      )}

      {activeModal === 'language' && (
        <Modal title={t('language')} onClose={() => setActiveModal(null)}>
          <div className="space-y-3">
            {[
              { id: 'en', label: t('english'), flag: '🇺🇸' },
              { id: 'id', label: t('indonesian'), flag: '🇮🇩' }
            ].map((lang) => (
              <button
                key={lang.id}
                onClick={() => {
                  setLanguage(lang.id as Language);
                  setActiveModal(null);
                }}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  language === lang.id 
                    ? 'bg-indigo-50 border-indigo-600' 
                    : 'bg-gray-50 border-transparent hover:border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{lang.flag}</span>
                  <span className={`font-bold ${language === lang.id ? 'text-indigo-600' : 'text-gray-700'}`}>
                    {lang.label}
                  </span>
                </div>
                {language === lang.id && <CheckCircle2 size={18} className="text-indigo-600" />}
              </button>
            ))}
          </div>
        </Modal>
      )}

      <div className="relative">
        {/* Cover Image */}
        <div className="h-48 md:h-64 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-[40px] shadow-lg overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        </div>
        
        {/* Profile Info Header */}
        <div className="px-8 -mt-16 relative z-10">
          <div className="flex flex-col md:flex-row items-end gap-6">
            <div className="relative group">
              <img 
                src={MOCK_STUDENT.avatar} 
                alt={MOCK_STUDENT.name} 
                className="w-32 h-32 md:w-40 md:h-40 rounded-[40px] border-8 border-white shadow-xl object-cover"
                referrerPolicy="no-referrer"
              />
              <button className="absolute bottom-2 right-2 p-2.5 bg-white rounded-2xl shadow-lg text-gray-600 hover:text-indigo-600 transition-colors border border-gray-100">
                <Camera size={20} />
              </button>
            </div>
            <div className="flex-1 pb-4 text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900 font-display">{MOCK_STUDENT.name}</h2>
              <p className="text-gray-500 font-medium">{MOCK_STUDENT.grade}</p>
            </div>
            <div className="pb-4 flex gap-3">
              <button 
                onClick={() => setActiveModal('edit')}
                className="px-6 py-3 bg-white border border-gray-100 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md transition-all flex items-center gap-2"
              >
                <Edit3 size={18} />
                Edit Profile
              </button>
              <button className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
                <QrCode size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Contact Info */}
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 font-display">{t('contactDetails')}</h3>
              {changesRemaining > 0 ? (
                <button 
                  onClick={() => {
                    setEditForm(contactInfo);
                    setActiveModal('contact_edit');
                  }}
                  className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
                  title={`${changesRemaining} changes left`}
                >
                  <Edit3 size={18} />
                </button>
              ) : (
                <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Limit Reached</span>
              )}
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gray-50 rounded-2xl text-gray-400 group-hover:text-indigo-600 transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Email</p>
                  <p className="text-sm font-medium text-gray-700">{contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gray-50 rounded-2xl text-gray-400 group-hover:text-indigo-600 transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-medium text-gray-700">{contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-gray-50 rounded-2xl text-gray-400 group-hover:text-indigo-600 transition-colors">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Address</p>
                  <p className="text-sm font-medium text-gray-700">{contactInfo.address}</p>
                </div>
              </div>
            </div>
            {changesRemaining > 0 && (
              <p className="text-[10px] text-gray-400 text-center font-medium">
                {changesRemaining} edit chances remaining
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Academic Summary & Settings */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-indigo-50 p-8 rounded-[40px] border border-indigo-100 flex flex-col md:flex-row items-center gap-8">
            <div className="bg-white p-4 rounded-3xl shadow-sm">
              <QrCode size={140} className="text-indigo-900" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <ShieldCheck className="text-indigo-600" size={20} />
                <h3 className="text-xl font-bold text-gray-900 font-display">{t('digitalId')}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4 opacity-80">{t('scanCode')}</p>
              <div className="inline-block px-4 py-2 bg-white rounded-xl border border-gray-100">
                <p className="text-xs font-bold text-indigo-600 tracking-widest uppercase">{MOCK_STUDENT.id}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 font-display mb-6">{t('academicAchievements')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-indigo-50 transition-all">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Honor Roll</p>
                <p className="text-xl font-bold text-gray-900">Dean's List 2023</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-indigo-50 transition-all">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Extracurricular</p>
                <p className="text-xl font-bold text-gray-900">Chess Club Pres.</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 font-display mb-6">{t('security')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'password', label: t('changePassword'), icon: Lock },
                { id: 'notifications', label: t('notifications'), icon: Bell },
                { id: 'privacy', label: t('privacySettings'), icon: Eye },
                { id: 'language', label: t('language'), icon: Languages }
              ].map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => setActiveModal(item.id)}
                  className="flex items-center justify-between p-5 rounded-2xl bg-gray-50 hover:bg-indigo-50 transition-all group border border-transparent hover:border-indigo-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-xl text-gray-400 group-hover:text-indigo-600 transition-colors shadow-sm">
                      <item.icon size={18} />
                    </div>
                    <span className="text-sm font-bold text-gray-700 group-hover:text-gray-900">{item.label}</span>
                  </div>
                  <ExternalLink size={16} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
