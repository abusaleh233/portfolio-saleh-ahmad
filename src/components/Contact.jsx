import React from 'react';

const Contact = () => {
    return (
        <section className="w-full min-h-screen bg-slate-900 text-white py-20">
            <div className="max-w-5xl mx-auto px-6">

                {/* Section Title */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold">Contact Me</h2>
                    <p className="text-slate-400 mt-4">
                        Let’s discuss your project or just say hello 👋
                    </p>
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-12">

                    {/* Left Info */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
                        <p className="text-slate-400 mb-8">
                            I’m always open to discussing new opportunities, creative ideas,
                            or collaborations.
                        </p>

                        <div className="space-y-4">
                            <p>
                                <span className="font-semibold">Email:</span>{' '}
                                <a
                                    href="mailto:abusaleh233@gmail.com"
                                    className="text-blue-400 hover:underline"
                                >
                                    abusaleh233@gmail.com
                                </a>
                            </p>

                            <p>
                                <span className="font-semibold">Location:</span>Dhaka, Bangladesh
                            </p>
                        </div>
                    </div>

                    {/* Right Form */}
                    <form className="bg-slate-800 rounded-xl p-8 space-y-6">
                        <div>
                            <label className="block mb-2 text-sm">Name</label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-3 rounded-lg bg-slate-700
                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm">Email</label>
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full px-4 py-3 rounded-lg bg-slate-700
                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm">Message</label>
                            <textarea
                                rows="4"
                                placeholder="Your Message"
                                className="w-full px-4 py-3 rounded-lg bg-slate-700
                focus:outline-none focus:ring-2 focus:ring-blue-500"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 rounded-lg bg-blue-600
              hover:bg-blue-700 transition font-semibold"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
