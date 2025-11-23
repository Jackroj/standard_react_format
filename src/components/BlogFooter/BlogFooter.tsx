export const BlogFooter = () => {
  return (
    <footer className="bg-gray-800 text-white py-[2rem] px-[2rem] mt-[4rem]">
      <div className="max-w-[90%] mx-auto text-center">
        <p className="text-[0.875rem]">
          © {new Date().getFullYear()} Deva's Blog. All rights reserved.
        </p>
        <nav className="mt-[1rem]" aria-label="Footer navigation">
          <ul className="flex justify-center gap-[2rem] list-none">
            <li>
              <a
                href="#"
                className="text-blue-300 hover:text-blue-100 transition-colors"
                aria-label="About"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-300 hover:text-blue-100 transition-colors"
                aria-label="Contact"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-blue-300 hover:text-blue-100 transition-colors"
                aria-label="Privacy Policy"
              >
                Privacy
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};

