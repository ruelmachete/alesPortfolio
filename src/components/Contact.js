import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="py-16 px-6 md:px-12 bg-white rounded-xl shadow-md mx-4 md:mx-auto mt-8 max-w-4xl mb-8">
            <div className="container mx-auto">
                <h2 className="text-4xl text-center mb-10 text-black">Get in Touch</h2>
                <div className="max-w-xl mx-auto bg-gray-50 p-8 rounded-lg shadow-lg">
                    <p className="text-center text-gray-700 mb-6 text-justify-custom">
                        Have a question or want to collaborate? Feel free to send me a message!
                    </p>
                    <form action="#" method="POST" className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" id="name" name="name" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm" placeholder="Your Name" required />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" id="email" name="email" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm" placeholder="your.email@example.com" required />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea id="message" name="message" rows="5" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-black focus:border-black sm:text-sm" placeholder="Your message..." required></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition duration-300 transform hover:scale-105">
                                Send Message
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;