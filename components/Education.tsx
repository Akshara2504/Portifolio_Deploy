import React from 'react';
import { EDUCATION_DATA, CERTIFICATIONS_DATA, EXTRACURRICULAR_DATA } from '../constants';
import { GraduationCap, Award, Star } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        
        {/* Education Section */}
        <div className="mb-20">
            <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Education</h2>
            <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-8 max-w-4xl mx-auto">
            {EDUCATION_DATA.map((edu, index) => (
                <div key={index} className="flex flex-col md:flex-row gap-6 glass-card p-6 rounded-xl border-l-4 border-l-cyan-500">
                <div className="flex-shrink-0 md:w-16 md:h-16 flex items-center justify-center bg-slate-800 rounded-full text-cyan-400 hidden md:flex">
                    <GraduationCap size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">{edu.school}</h3>
                    <p className="text-lg text-cyan-400 font-medium mb-1">{edu.degree}</p>
                    <div className="flex items-center gap-4 text-slate-400 text-sm">
                    <span>{edu.location}</span>
                    <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                    <span className="text-slate-300 font-semibold">{edu.grade}</span>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>

        {/* Certifications & Extra Curricular Grid */}
        <div className="grid md:grid-cols-2 gap-12">
            
            {/* Certifications */}
            <div>
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Award className="text-cyan-400" /> Certifications
                </h3>
                <div className="space-y-4">
                    {CERTIFICATIONS_DATA.map((cert, index) => (
                        <div key={index} className="glass-card p-4 rounded-lg flex items-center gap-4 hover:bg-slate-800 transition-colors">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <div>
                                <h4 className="font-semibold text-slate-200">{cert.name}</h4>
                                <p className="text-sm text-slate-400">{cert.issuer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Extra Curricular */}
            <div>
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <Star className="text-cyan-400" /> Extra Curricular
                </h3>
                <div className="space-y-4">
                    {EXTRACURRICULAR_DATA.map((activity, index) => (
                        <div key={index} className="glass-card p-4 rounded-lg hover:bg-slate-800 transition-colors">
                            <h4 className="font-semibold text-slate-200">{activity.role}</h4>
                            <p className="text-sm text-slate-400 mb-1">{activity.event}</p>
                            {activity.year !== "N/A" && (
                                <span className="text-xs px-2 py-0.5 bg-slate-700 text-slate-300 rounded-full">
                                    {activity.year}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Education;