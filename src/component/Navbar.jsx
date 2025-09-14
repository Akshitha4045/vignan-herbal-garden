import { IoIosArrowDropdown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import logo from '/src/assets/vignan.svg';

const categories = ["ornamental", "edible", "foliage", "herbal",];

const Menu = () => {
    const navigate = useNavigate();

    const handleCategoryClick = (category) => {
        navigate(`/category/${category.toLowerCase()}`); // Navigate to lowercase route
    };

    return (
        <div className="flex justify-between items-center p-4 bg-green-800 shadow-md">
            <ul className="flex items-center gap-8 font-medium text-white mx-auto">
                <li 
                    className="text-xl font-semibold hover:underline hover:underline-offset-2 cursor-pointer" 
                    onClick={() => navigate("/")}
                >
                    Home
                </li>
                <li 
                    className="text-xl font-semibold hover:underline hover:underline-offset-2 cursor-pointer" 
                    onClick={() => navigate("/about")}
                >
                    About
                </li>
                <li 
                    className="text-xl font-semibold hover:underline hover:underline-offset-2 cursor-pointer" 
                    onClick={() => navigate("/contact")}
                >
                    Contact Us
                </li>

                <div className="relative group">
                    <li className="flex items-center justify-center gap-2 text-xl font-semibold hover:underline hover:underline-offset-2 cursor-pointer">
                        Category
                        <IoIosArrowDropdown size={25} />
                    </li>
                    <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-b z-10">
                        {categories.map((category, index) => (
                            <button 
                                key={index}
                                onClick={() => handleCategoryClick(category)}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-200"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </ul>
            <img src={logo} alt="Vignan University Logo" className="h-12" />
        </div>
    );
};

export default Menu;
