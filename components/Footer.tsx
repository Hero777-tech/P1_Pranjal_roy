'use client';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-400 py-10">
            <div className="container mx-auto max-w-6xl px-4">
                <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                    <div className="mb-6 md:mb-0">
                        <a href="#home" className="text-3xl font-pacifico text-white">
                            Pranjal Roy
                        </a>
                        <p className="mt-2">Creative Designer</p>
                    </div>
                    <div className="mb-6 md:mb-0">
                        <p>&copy; {new Date().getFullYear()} Pranjal Roy. All Rights Reserved.</p>
                    </div>
                    <div className="flex justify-center space-x-4">
                        <a href="#" className="hover:text-orange-500 transition-colors"><i className="ri-facebook-fill text-xl"></i></a>
                        <a href="#" className="hover:text-orange-500 transition-colors"><i className="ri-twitter-x-fill text-xl"></i></a>
                        <a href="#" className="hover:text-orange-500 transition-colors"><i className="ri-instagram-fill text-xl"></i></a>
                        <a href="#" className="hover:text-orange-500 transition-colors"><i className="ri-linkedin-box-fill text-xl"></i></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;