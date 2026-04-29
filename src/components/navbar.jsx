const Navbar = () => {
  return (
    <nav className="bg-red-900 text-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Nama */}
        <h1 className="text-xl font-semibold">
          Djukallita Tafiana Djoewarsa
        </h1>

        {/* Menu */}
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-gray-300 transition">About</a>
          <a href="#" className="hover:text-gray-300 transition">Profile</a>
          <a href="#" className="hover:text-gray-300 transition">Contact</a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;