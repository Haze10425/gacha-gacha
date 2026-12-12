import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold">
          Gacha Gacha
        </Link>

        <nav className="flex gap-5">
          <Link to="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;