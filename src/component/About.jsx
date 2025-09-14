import React from 'react';
import aboutImage from '/src/assets/garden 1.jpg'; // Adjust the path if needed

const About = () => {
    return (
        <div className="relative">
            {/* Navbar */}
            <nav className="bg-green-900 text-white p-4 shadow-md">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">Vignan's Green Audit</h1>
                    <ul className="flex space-x-4">
                        <li><a href="/" className="hover:text-gray-300">Home</a></li>
                        <li><a href="/about" className="hover:text-gray-300">About</a></li>
                        <li><a href="/contact" className="hover:text-gray-300">Contact</a></li>
                    </ul>
                </div>
            </nav>

            {/* About Section */}
            <div className="p-4">
                <h1 className="text-3xl font-bold mb-4">About Us</h1>
                <div className="relative">
                    <img 
                        src={aboutImage} 
                        alt="Environmental Audit" 
                        className="w-full h-auto mb-4 rounded-lg shadow-md" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-white bg-black bg-opacity-50 rounded-lg">
                        <p className="text-lg leading-relaxed text-center p-4">
                            A pristine and hygienic environment aids effective learning and also provides an environment that is most effective for learning. In order to address the environmental issues, various efforts have been put forward in different parts of the world. Environmental Management Systems (EMS) is very popular in the industrial sector and International environmental standards do not suit the existing Indian educational system. Therefore, Vignan’s Foundation for Science, Technology & Research, has come up with a compatible system by developing locally- applicable techniques for sustainable environment. An indigenized system that is simple has been devised in order to monitor environmental performance of educational institution. The system comes with a set of questions that are to be answered on a regular basis. Environmental conditions may be monitored from angles that are relevant to Indian requirements, without stress on legal issues or compliance. This highly innovative scheme is user- friendly and also voluntary. This monitoring system aids the institution to set environmental examples for the community and also to instruct young learners.
                            Green and Environment audit plays a key role in the environmental sustainability and creates awareness among staff and students about suitable use of resources. It’s a process that involves analyzing the different components of environmental diversity that includes systematic identification, quantification, recording, reporting and analysis which will lead to various establishments. It brings an eco-friendly ambience within and outside of the concerned sites through the environmental practices. Green and environment audit is crucial for the conservation of resources by making an estimate of how and where they are using the major amount of energy and water resources. It also works on the recycling plans in which it determines the volume and the type of the waste along with the waste minimization plan. It helps every individual to take part in knowing the importance of health consciousness and environmental awareness along with the ethics and values. It reveals that the staff and students about the impact of the green environment on the campus. The environmental sustainability is paving its way in the current world and educational institutions should make their contribution towards it. Vignan’s Foundation Foundation for Science, Technology & Research (Deemed to be University), should make its own contributions towards a sustainable future.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
