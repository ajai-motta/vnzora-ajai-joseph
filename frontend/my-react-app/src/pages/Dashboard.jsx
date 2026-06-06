import DashboardCard from '../components/DashboardCard'
import BookTable from '../components/BookTable'
const mockBooks = [
  {
    id: 1,
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    borrowedBy: 'John Smith',
    borrowDate: '2024-05-01',
    dueDate: '2024-05-15',
    status: 'active',
  },
  {
    id: 2,
    title: '1984',
    author: 'George Orwell',
    borrowedBy: 'Jane Doe',
    borrowDate: '2024-04-20',
    dueDate: '2024-05-04',
    status: 'overdue',
  },
  {
    id: 3,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    borrowedBy: 'Mike Johnson',
    borrowDate: '2024-04-15',
    dueDate: '2024-04-29',
    status: 'returned',
  },
  {
    id: 4,
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    borrowedBy: 'Sarah Williams',
    borrowDate: '2024-05-05',
    dueDate: '2024-05-19',
    status: 'active',
  },
  {
    id: 5,
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    borrowedBy: 'Robert Brown',
    borrowDate: '2024-04-28',
    dueDate: '2024-05-12',
    status: 'active',
  },
]

export default function Dashboard() {
  return (
    <div className="px-4 py-8 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your library management system.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard title="Total Books" value="5,234" icon="📚" color="blue" />
        <DashboardCard title="Issued Books" value="1,823" icon="📖" color="orange" />
        <DashboardCard title="Available Books" value="3,411" icon="✅" color="green" />
        <DashboardCard title="Registered Members" value="2,145" icon="👥" color="purple" />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
            Add New Book
          </button>
          <button className="px-4 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors text-sm">
            Register Member
          </button>
          <button className="px-4 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors text-sm">
            Record Borrowing
          </button>
          <button className="px-4 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors text-sm">
            Generate Report
          </button>
        </div>
      </div>

      {/* Recent Borrowed Books */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Borrowed Books</h2>
        <BookTable books={mockBooks} />
      </div>
    </div>
  )
}
