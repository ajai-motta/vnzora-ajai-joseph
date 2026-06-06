export default function Profile() {
  const userEmail = localStorage.getItem('user_email') || 'user@example.com'
  const userName = localStorage.getItem('user_name') || 'Library User'

  const borrowingHistory = [
    {
      id: 1,
      bookTitle: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      borrowDate: '2024-05-01',
      returnDate: null,
      dueDate: '2024-05-15',
    },
    {
      id: 2,
      bookTitle: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      borrowDate: '2024-04-15',
      returnDate: '2024-04-29',
      dueDate: '2024-04-29',
    },
    {
      id: 3,
      bookTitle: '1984',
      author: 'George Orwell',
      borrowDate: '2024-03-20',
      returnDate: '2024-04-03',
      dueDate: '2024-04-03',
    },
  ]

  return (
    <div className="px-4 py-8 lg:px-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto flex items-center justify-center text-white text-3xl mb-4">
                👤
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{userName}</h2>
              <p className="text-gray-600 mt-2">{userEmail}</p>
            </div>

            <div className="space-y-4">
              <div className="border-t pt-4">
                <p className="text-gray-600 text-sm">Member Since</p>
                <p className="text-gray-900 font-semibold">January 2024</p>
              </div>
              <div className="border-t pt-4">
                <p className="text-gray-600 text-sm">Membership Status</p>
                <p className="text-green-600 font-semibold">✓ Active</p>
              </div>
              <div className="border-t pt-4">
                <p className="text-gray-600 text-sm">Total Borrowings</p>
                <p className="text-gray-900 font-semibold">24</p>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Membership Details & Borrowing History */}
        <div className="lg:col-span-2 space-y-8">
          {/* Membership Details */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Membership Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Membership ID</p>
                <p className="text-gray-900 font-semibold mt-1">LMS-2024-001234</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Membership Type</p>
                <p className="text-gray-900 font-semibold mt-1">Premium</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Expiry Date</p>
                <p className="text-gray-900 font-semibold mt-1">December 31, 2024</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Books Issued Limit</p>
                <p className="text-gray-900 font-semibold mt-1">5 books</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Current Borrowings</p>
                <p className="text-gray-900 font-semibold mt-1">2 books</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600 text-sm font-medium">Outstanding Fines</p>
                <p className="text-red-600 font-semibold mt-1">$0.00</p>
              </div>
            </div>
          </div>

          {/* Borrowing History */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Borrowing History</h2>
            <div className="space-y-4">
              {borrowingHistory.map((record) => (
                <div key={record.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{record.bookTitle}</h3>
                      <p className="text-gray-600 text-sm">by {record.author}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        record.returnDate
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {record.returnDate ? 'Returned' : 'Active'}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t border-gray-200">
                    <div>
                      <p className="text-gray-600 text-xs">Borrowed</p>
                      <p className="text-gray-900 text-sm font-medium">{record.borrowDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs">Due Date</p>
                      <p className="text-gray-900 text-sm font-medium">{record.dueDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-xs">Returned</p>
                      <p className="text-gray-900 text-sm font-medium">{record.returnDate || '—'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
