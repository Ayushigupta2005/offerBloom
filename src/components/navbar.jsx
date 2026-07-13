function Navbar() {
  return (
    <nav
      className="
      flex
      justify-between
      items-center
      px-10
      py-5
      bg-white
      shadow-md
      "
    >
      <h1 className="text-2xl font-bold text-emerald-600 cursor-pointer">
        OfferBloom
      </h1>

      <ul className="flex gap-8 list-none text-gray-700 font-medium">
        <li className="cursor-pointer hover:text-emerald-600 transition-colors duration-300">
          Home
        </li>

        <li className="cursor-pointer hover:text-emerald-600 transition-colors duration-300">
          Features
        </li>

        <li className="cursor-pointer hover:text-emerald-600 transition-colors duration-300">
          Dashboard
        </li>

        <li className="cursor-pointer hover:text-emerald-600 transition-colors duration-300">
          About
        </li>
      </ul>

      <button
        className="
        bg-emerald-500
        text-white
        px-5
        py-2
        rounded-lg
        hover:bg-emerald-600
        transition-all
        duration-300
        "
      >
        Login
      </button>
    </nav>
  );
}

export default Navbar;
