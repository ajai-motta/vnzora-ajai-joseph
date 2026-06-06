import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    {
      icon: '📚',
      title: 'Book Management',
      description:
        'Organize and manage your entire book collection with advanced cataloging and search capabilities.',
    },
    {
      icon: '👥',
      title: 'Member Management',
      description:
        'Maintain member profiles, memberships, and borrowing activities in one place.',
    },
    {
      icon: '📋',
      title: 'Borrowing Records',
      description:
        'Track issued books, due dates, returns, and overdue penalties efficiently.',
    },
    {
      icon: '📊',
      title: 'Analytics',
      description:
        'Gain valuable insights into library activity through interactive reports.',
    },
    {
      icon: '🔒',
      title: 'Secure Authentication',
      description:
        'Role-based access and JWT authentication keep your data protected.',
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description:
        'Access the system seamlessly from desktops, tablets, and mobile devices.',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">
            LibraryMS
          </h1>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-gray-600 hover:text-blue-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium mb-6">
                Modern Library Solution
              </span>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Manage Your Library
                <span className="block text-blue-600">
                  Smarter & Faster
                </span>
              </h1>

              <p className="mt-6 text-xl text-gray-600 leading-relaxed">
                Streamline book management, member registration,
                borrowing records, and analytics with a modern
                library management platform.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/login"
                  className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-center hover:bg-blue-700 transition shadow-lg"
                >
                  Get Started
                </Link>

                <Link
                  to="/register"
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold text-center hover:bg-blue-600 hover:text-white transition"
                >
                  Create Account
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>

              <div className="relative bg-white rounded-3xl shadow-2xl p-12 border border-gray-100">
                <div className="text-[10rem] text-center">
                  📚
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Key Features
          </h2>

          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16">
            Everything you need to manage books, members,
            transactions, and reports efficiently.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl mb-6">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-24 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 text-center">
            {[
              ['5,000+', 'Books Managed'],
              ['2,000+', 'Active Members'],
              ['50,000+', 'Transactions'],
              ['99%', 'System Uptime'],
            ].map(([number, label]) => (
              <div
                key={label}
                className="hover:scale-105 transition"
              >
                <div className="text-5xl font-extrabold text-white">
                  {number}
                </div>

                <p className="text-blue-100 mt-3">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-14 text-center text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

            <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>

            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">
                Ready to Transform Your Library?
              </h2>

              <p className="text-xl opacity-90 max-w-3xl mx-auto mb-10">
                Join libraries that use our platform to simplify
                operations, improve efficiency, and deliver a better
                experience for members.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/login"
                  className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition"
                >
                  Login to Dashboard
                </Link>

                
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}