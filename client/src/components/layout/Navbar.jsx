import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link to="/" className="text-2xl font-bold">
          NovaCart AI
        </Link>

        <div className="flex items-center gap-8">

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/categories">Categories</Link>

        </div>

        <Button><Link
  to="/login"
  className="font-semibold text-white-600 hover:underline"
>
  Login
</Link></Button>

      </div>
    </nav>
  );
};

export default Navbar;