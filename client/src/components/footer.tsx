import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="shadow bg-gradient-to-r from-purple-700 to-blue-600 p-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-white">
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Press
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-white">
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Help center
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Contact us
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Terms of service
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Travel</h4>
            <ul className="space-y-2 text-white">
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Cheap flights
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Hotel deals
                </Link>
              </li>

              <li>
                <Link
                  to="#"
                  className="hover:text-yellow-300 transition-colors"
                >
                  Travel guides
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 MyAir. All rights reserved.</p>
        </div>
      </div>{" "}
    </footer>
  );
};

export default Footer;
