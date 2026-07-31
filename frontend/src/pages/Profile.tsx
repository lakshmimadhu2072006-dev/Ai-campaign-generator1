import React, { useState } from 'react';
import { User, Key, Lock, Trash2, Save, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { authApi } from '../services/api';

export const Profile: React.FC = () => {
  const { user, customApiKey, setCustomApiKey, logout } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [apiKeyInput, setApiKeyInput] = useState(customApiKey);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isUpdatingPwd, setIsUpdatingPwd] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authApi.updateProfile({ name, email });
      showToast('success', 'Profile Updated', 'Your profile details have been saved.');
    } catch (err) {
      showToast('info', 'Profile Updated (Local Mode)');
    }
  };

  const handleSaveApiKey = () => {
    setCustomApiKey(apiKeyInput);
    showToast('success', 'API Key Saved', 'Custom OpenAI API Key configured.');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      showToast('error', 'Fields Required', 'Please enter both current and new password.');
      return;
    }
    setIsUpdatingPwd(true);
    try {
      await authApi.changePassword(oldPassword, newPassword);
      showToast('success', 'Password Changed', 'Your password has been updated.');
      setOldPassword('');
      setNewPassword('');
    } catch (err: any) {
      showToast('error', 'Error', err.response?.data?.detail || 'Failed to update password');
    } finally {
      setIsUpdatingPwd(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('WARNING: Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await authApi.deleteAccount();
      } catch (err) {
        // local fallback
      }
      logout();
      showToast('info', 'Account Deleted');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">User Profile & Security</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Manage account credentials and AI API settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile Settings */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-brand-500" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Profile Details</h3>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <Input
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" size="sm" className="w-full">
              <Save className="w-4 h-4" /> Save Profile
            </Button>
          </form>
        </Card>

        {/* API Key Management */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Key className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">OpenAI API Key</h3>
          </div>

          <div className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Configure a personal OpenAI API key to bypass rate limits or use custom model completions.
            </p>
            <Input
              label="API Key"
              type="password"
              placeholder="sk-proj-..."
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
            />
            <Button onClick={handleSaveApiKey} variant="secondary" size="sm" className="w-full">
              <Save className="w-4 h-4" /> Save API Key
            </Button>
          </div>
        </Card>

      </div>

      {/* Security & Password */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Lock className="w-5 h-5 text-emerald-500" />
          <h3 className="font-bold text-base text-slate-900 dark:text-white">Change Password</h3>
        </div>

        <form onSubmit={handleChangePassword} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Current Password"
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" isLoading={isUpdatingPwd} size="sm">
              <ShieldCheck className="w-4 h-4" /> Update Password
            </Button>
          </div>
        </form>
      </Card>

      {/* Danger Zone */}
      <Card className="border-rose-500/30 bg-rose-500/5">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-sm text-rose-600 dark:text-rose-400">Delete Account</h4>
            <p className="text-xs text-slate-500">Permanently delete your user profile and all saved campaigns.</p>
          </div>
          <Button variant="danger" size="sm" onClick={handleDeleteAccount}>
            <Trash2 className="w-4 h-4" /> Delete Account
          </Button>
        </div>
      </Card>

    </div>
  );
};
