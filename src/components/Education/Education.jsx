import React from "react";
import { education, languages, careerGoal } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Academic background and qualifications
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
            <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
              <h4 className="text-sm text-[#8245ec] mt-1">{edu.school}</h4>
              <p className="text-sm text-gray-500 mt-1">{edu.date}</p>
              <p className="mt-2 text-gray-400 font-bold">Status: {edu.grade}</p>
              <p className="mt-3 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Languages */}
      <div className="mt-16 text-center">
        <h3 className="text-2xl font-bold text-white mb-2">LANGUAGES</h3>
        <div className="w-20 h-1 bg-purple-500 mx-auto mb-8 rounded-full"></div>
        <div className="flex flex-wrap justify-center gap-6">
          {languages.map((lang) => (
            <div
              key={lang.name}
              className="bg-gray-900 border border-gray-700 rounded-2xl px-8 py-6 shadow-[0_0_15px_1px_rgba(130,69,236,0.2)] min-w-[160px]"
            >
              <p className="text-white font-bold text-lg">{lang.name}</p>
              <p className="text-[#8245ec] text-sm mt-1">{lang.level}</p>
              <div className="flex gap-1 mt-3 justify-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div
                    key={star}
                    className={`w-4 h-4 rounded-full ${
                      star <= lang.rating ? "bg-[#8245ec]" : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Career Goal */}
      <div className="mt-16 bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-[0_0_20px_1px_rgba(130,69,236,0.2)] text-center">
        <h3 className="text-2xl font-bold text-white mb-4">🎯 CAREER GOAL</h3>
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">{careerGoal}</p>
      </div>
    </section>
  );
};

export default Education;
