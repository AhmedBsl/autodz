import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-auto">
      <div className="container-max section-padding">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          {/* Left Side - Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">AutoVerif</h3>
            <p className="text-gray-400 text-sm">
              Quickly build beautiful wireframes in Sketch
            </p>
          </div>

          {/* Middle - Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-1 lg:px-8">
            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>9565 S. Railroad Dr.</li>
                <li>Spring Valley, NY 10977</li>
                <li>United States</li>
                <li>0800 012345678</li>
              </ul>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Navigation Item
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Other Nav item
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold mb-4">Social media</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookie Agreement
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Buttons (Top Right) */}
          <div className="flex flex-col gap-3 lg:items-end">
            <Link
              to="/login"
              className="px-6 py-3 bg-transparent border-2 border-gray-600 text-white rounded-lg hover:bg-gray-800 transition-colors text-center whitespace-nowrap"
            >
              Connexion
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity text-center whitespace-nowrap"
            >
              Inscris-moi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
