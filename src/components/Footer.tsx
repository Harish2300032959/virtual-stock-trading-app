export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-600 mb-4 md:mb-0">
            © 2024 Virtual Stock Trading App. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-gray-600">
            <a href="#" className="hover:text-primary-600">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-600">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary-600">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

