import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
      alert("Thank you for your message! (Demo Only)");
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-cyan-900/10 to-transparent -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
                <div className="glass-card p-8 rounded-2xl h-full">
                    <h3 className="text-2xl font-semibold text-white mb-6">Let's Connect</h3>
                    <p className="text-slate-400 mb-8">
                        I am currently open to new opportunities and collaborations. 
                        Feel free to reach out if you have any questions or just want to say hi!
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-slate-300">
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-cyan-400">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Phone</p>
                                <p className="font-medium">{PERSONAL_INFO.phone}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-slate-300">
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-cyan-400">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Email</p>
                                <p className="font-medium">{PERSONAL_INFO.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-slate-300">
                            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-cyan-400">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Location</p>
                                <p className="font-medium">Hyderabad, India</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl">
                <div className="mb-6">
                    <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                        placeholder="Your Name"
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                        placeholder="your@email.com"
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formState.message}
                        onChange={handleChange}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                        placeholder="How can I help you?"
                    ></textarea>
                </div>
                <button
                    type="submit"
                    disabled={isSubmitted}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
                >
                    {isSubmitted ? 'Sending...' : (
                        <>
                            Send Message <Send size={18} />
                        </>
                    )}
                </button>
            </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;