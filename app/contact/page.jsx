export default function Contact() {
    return (
        <div className="container py-16">
            <h1 className="text-4xl font-bold text-center">Contact Us</h1>
            <div className="grid lg:grid-cols-2 gap-8 mt-16">
                <div>
                    <h2 className="text-2xl font-bold">Get in Touch</h2>
                    <p className="mt-4 text-gray-500 dark:text-gray-300">Have a project in mind? We'd love to hear from you. Fill out the form and we'll get back to you as soon as possible.</p>
                    <div className="mt-8 space-y-4">
                        <p>123 Main Street</p>
                        <p>Anytown, USA 12345</p>
                        <p>Phone: (123) 456-7890</p>
                        <p>Email: contact@yourdesignstudio.com</p>
                    </div>
                </div>
                <div>
                    <form>
                        <div className="grid grid-cols-1 gap-6">
                            <label className="block">
                                <span className="text-gray-700 dark:text-gray-300">Full name</span>
                                <input type="text" className="block w-full mt-1 bg-gray-100 border-transparent rounded-md focus:border-gray-500 focus:bg-white focus:ring-0 dark:bg-gray-800 dark:focus:bg-gray-700" placeholder="" />
                            </label>
                            <label className="block">
                                <span className="text-gray-700 dark:text-gray-300">Email address</span>
                                <input type="email" className="block w-full mt-1 bg-gray-100 border-transparent rounded-md focus:border-gray-500 focus:bg-white focus:ring-0 dark:bg-gray-800 dark:focus:bg-gray-700" placeholder="" />
                            </label>
                            <label className="block">
                                <span className="text-gray-700 dark:text-gray-300">Message</span>
                                <textarea className="block w-full mt-1 bg-gray-100 border-transparent rounded-md focus:border-gray-500 focus:bg-white focus:ring-0 dark:bg-gray-800 dark:focus:bg-gray-700" rows="3"></textarea>
                            </label>
                            <button type="submit" className="px-6 py-3 text-sm text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2 dark:bg-gray-700 dark:hover:bg-gray-600">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}