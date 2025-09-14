import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import fullData from '../data/data.json'; // Adjust the path as necessary

const PlantDetails = () => {
  const { titleforRouting } = useParams();
  const [activeContent, setActiveContent] = useState<string | null>(null);

  const plantDetails = fullData.find((item) => item.titleforRouting === titleforRouting);

  if (!plantDetails) {
    return <div className="text-center text-red-500 mt-10">Plant details not found.</div>;
  }

  const headings = [
    { id: 'commonName', title: 'Common Name', content: plantDetails.common_name },
    { id: 'scientificName', title: 'Scientific Name', content: plantDetails.scientific_name },
    { id: 'family', title: 'Family', content: plantDetails.family },
    { id: 'introduction', title: 'Introduction', content: plantDetails.Introduction },
    { id: 'medicinalUses', title: 'Medicinal Uses', content: plantDetails.medicinal_Uses },
    { id: 'properties', title: 'Properties', content: plantDetails.properties },
    { id: 'research', title: 'Research and Studies', content: plantDetails.research_and_studies },
    { id: 'currentTrend', title: 'Current Trend', content: plantDetails.current_trend },
    {
      id: 'phytochemical_constituents',
      title: 'Phytochemical Constituents',
      content: plantDetails.phytochemical_constituents,
    },
  ];

  const handleHeadingClick = (id: string) => {
    setActiveContent(activeContent === id ? null : id);
  };

  const activeHeading = headings.find((heading) => heading.id === activeContent);

  return (
    <div className="flex flex-col md:flex-row p-6 bg-gradient-to-r from-green-300 to-blue-300 shadow-lg rounded-lg max-w-4xl mx-auto">
      <div className="md:w-1/3 p-4 bg-gradient-to-b from-yellow-300 to-orange-300 rounded-lg shadow-md">
        <h2 className="text-3xl font-bold mb-4 text-green-900">Plant Details</h2>
        <ul className="list-none">
          {headings.map((heading) => (
            <li
              key={heading.id}
              className="cursor-pointer my-2 text-blue-700 hover:text-blue-900 hover:underline transition duration-200"
              onClick={() => handleHeadingClick(heading.id)}
            >
              {heading.title}
            </li>
          ))}
        </ul>
      </div>

      <div className="md:w-2/3 p-4">
        <img
          src={plantDetails.imageSrc}
          alt={plantDetails.title}
          className="w-full max-w-md h-auto rounded-md mb-4 shadow-lg border-4 border-black-400"
        />

        {activeHeading && (
          <div className="mt-4 p-4 border border-gray-300 rounded-md bg-white shadow-md">
            <h3 className="text-lg font-semibold text-purple-700">{activeHeading.title}</h3>

            {activeHeading.id === 'phytochemical_constituents' ? (
              typeof activeHeading.content === 'string' ? (
                <a
                  href={activeHeading.content}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  Click here to view phytochemical constituents
                </a>
              ) : (
                <p className="text-red-500">Invalid link data</p>
              )
            ) : (
              <p className="text-gray-800">{activeHeading.content as string}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDetails;
