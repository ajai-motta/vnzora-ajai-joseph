import { useState } from 'react'

export default function Settings() {
  const [settings, setSettings] = useState({
    email: localStorage.getItem('user_email') || 'user@example.com',
    phone: '+1 (555) 123-4567',
    language: 'English',
    timezone: 'UTC-5 (EST)',
  })

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    bookAvailable: true,
    dueDateReminder: true,
    fineNotifications: true,
    weeklyDigest: false,
  })

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [message, setMessage] = useState('')

  const handleSettingChange = (key, value) => {
  setSettings(prev => ({
    ...prev,
    [key]: value,
  }))
}

  const handleNotificationChange = (key) => {
  setNotifications(prev => ({
    ...prev,
    [key]: !prev[key],
  }))
}

const handlePasswordChange = (e) => {
  const { name, value } = e.target

  setPasswordForm(prev => ({
    ...prev,
    [name]: value,
  }))
}
  const handleSaveSettings = () => {
    setMessage('Settings updated successfully!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleUpdatePassword = () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('Passwords do not match!')
      return
    }
    setMessage('Password updated successfully!')
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="px-4 py-8 lg:px-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Settings</h1>

      {message && (
        <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Account Settings */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleSettingChange('email', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={(e) => handleSettingChange('phone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => handleSettingChange('language', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => handleSettingChange('timezone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>UTC-5 (EST)</option>
                  <option>UTC-6 (CST)</option>
                  <option>UTC-7 (MST)</option>
                  <option>UTC-8 (PST)</option>
                  <option>UTC+0 (GMT)</option>
                  <option>UTC+1 (CET)</option>
                </select>
              </div>

              <button
                onClick={handleSaveSettings}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">Email Notifications</h3>
                  <p className="text-gray-600 text-sm">Receive email notifications for important updates</p>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.emailNotifications}
                    onChange={() => handleNotificationChange('emailNotifications')}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">Book Available Notifications</h3>
                  <p className="text-gray-600 text-sm">Get notified when reserved books become available</p>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.bookAvailable}
                    onChange={() => handleNotificationChange('bookAvailable')}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">Due Date Reminders</h3>
                  <p className="text-gray-600 text-sm">Receive reminders before your books are due</p>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.dueDateReminder}
                    onChange={() => handleNotificationChange('dueDateReminder')}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">Fine Notifications</h3>
                  <p className="text-gray-600 text-sm">Get notified about any outstanding fines</p>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.fineNotifications}
                    onChange={() => handleNotificationChange('fineNotifications')}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-900">Weekly Digest</h3>
                  <p className="text-gray-600 text-sm">Receive a weekly summary of library activities</p>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications.weeklyDigest}
                    onChange={() => handleNotificationChange('weeklyDigest')}
                    className="w-5 h-5 text-blue-600 rounded"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Password Change */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-8 sticky top-24">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Change Password</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2 text-sm">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <button
                onClick={handleUpdatePassword}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold text-sm"
              >
                Update Password
              </button>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-gray-700">
                <strong>Password tips:</strong>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>At least 8 characters</li>
                  <li>Mix of uppercase and lowercase</li>
                  <li>Include numbers and symbols</li>
                </ul>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
