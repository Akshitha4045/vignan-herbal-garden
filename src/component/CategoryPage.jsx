import { useParams } from "react-router-dom";
import plantData from "../data/PlantData";

const CategoryPage = () => {
  const { type } = useParams();
  const plants = plantData[type] || [];

  return (
    <div className="p-6 text-gray-900">
      <h1 className="text-3xl font-bold mb-6 capitalize">{type} Plants</h1>
      {plants.length > 0 ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {plants.map((plant, index) => (
            <li
              key={index}
              className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              {plant}
            </li>
          ))}
        </ul>
      ) : (
        <p>No plants found for this category.</p>
      )}
    </div>
  );
};

export default CategoryPage;
