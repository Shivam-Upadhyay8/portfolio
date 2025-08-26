import { useState } from "react";
import { Menu, X } from "lucide-react"; 
import { mainRoute } from "../../../constent/route";
import { Link } from "react-router";
// import { mainRoute } from "../../../constent/route";s

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-black text-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center">

    
        <h1 className="text-2xl font-bold text-cyan-400">Shivam Upadhyay</h1>
        <ul className="hidden md:flex space-x-6 text-xl font-medium">
          <li className="hover:text-cyan-400 transition"><a href="#home">Home</a></li>
          <li className="hover:text-cyan-400 transition"><a href="#projects">Projects</a></li>
          <li className="hover:text-cyan-400 transition"><a href="#about">About</a></li>
          <li className="hover:text-cyan-400 transition"> <Link to={mainRoute.contact}>Contact</Link></li>
        </ul>
        //service_3aydv18

  
        <button className="md:hidden focus:outline-none" onClick={toggleMenu}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-gray-900 px-4 pb-4">
          <ul className="flex flex-col space-y-3 text-sm font-medium">
            <li><a href="#home" onClick={toggleMenu} className="block hover:text-cyan-400">Home</a></li>
            <li><a href="#projects" onClick={toggleMenu} className="block hover:text-cyan-400">Projects</a></li>
            <li><a href="#about" onClick={toggleMenu} className="block hover:text-cyan-400">About</a></li>
            <li><a href="#contact" onClick={toggleMenu} className="block hover:text-cyan-400">Contact</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
