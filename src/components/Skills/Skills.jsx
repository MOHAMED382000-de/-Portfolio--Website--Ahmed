import React from "react";
import Tilt from "react-parallax-tilt";
import { SkillsInfo } from "../../constants";

const Skills = () => (
  <section
    id="skills"
    className="py-24 pb-24 px-[6vw] md:px-[7vw] lg:px-[15vw] font-sans bg-skills-gradient clip-path-custom"
  >
    <div className="text-center mb-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">SKILLS & EXPERTISE</h2>
      <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2 rounded-full"></div>
      <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold max-w-2xl mx-auto">
        Clinical competencies and professional interpersonal skills tailored for quality patient care.
      </p>
    </div>

    <div className="flex flex-wrap gap-6 py-8 justify-center">
      {SkillsInfo.map((category) => (
        <div
          key={category.title}
          className="bg-gray-900/90 backdrop-blur-md px-6 sm:px-8 py-8 w-full md:w-[48%] rounded-2xl border border-gray-700/60 
          shadow-[0_0_20px_1px_rgba(130,69,236,0.25)] flex flex-col justify-between"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-[#8245ec] mb-6 text-center border-b border-gray-800 pb-3">
            {category.title}
          </h3>
          <Tilt
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1000}
            scale={1.02}
            transitionSpeed={800}
            gyroscope={true}
          >
            <div className="flex flex-wrap gap-2.5 justify-center">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 bg-gray-800/80 border border-purple-500/30 rounded-full py-2 px-4 hover:border-[#8245ec] transition-all duration-300"
                >
                  {skill.logo && (
                    <img src={skill.logo} alt={skill.name} className="w-5 h-5 object-contain" />
                  )}
                  <span className="text-xs sm:text-sm font-medium text-gray-200">
                    ✓ {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </Tilt>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
