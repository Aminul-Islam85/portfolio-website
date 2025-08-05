import React from 'react';

function Contact() {
    return (
        <div className="min-h-screen bg-base-200 px-6 py-12">
            <div className="max-w-xl mx-auto bg-base-100 shadow-md p-8 rounded">
                <h2 className="text-3xl font-bold mb-6 text-center">Contact Me</h2>

                <form
                    action="https://formspree.io/f/xanbdgob"
                    method="POST"
                    className="space-y-4"
                >
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        className="input input-bordered w-full"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        className="input input-bordered w-full"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Your Message"
                        className="textarea textarea-bordered w-full"
                        rows="5"
                        required
                    ></textarea>

                    {/* Optional: spam protection */}
                    <input type="text" name="_gotcha" style={{ display: 'none' }} />

                    {/* Optional: redirect after submit */}
                    {/* <input type="hidden" name="_next" value="https://yourdomain.com/thank-you" /> */}

                    <button type="submit" className="btn btn-primary w-full">Send</button>
                </form>
            </div>
        </div>
    );
}

export default Contact;
