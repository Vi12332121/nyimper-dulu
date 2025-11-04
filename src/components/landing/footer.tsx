
import Link from "next/link";
import FooterLogo from "../footer-logo";

const Footer = () => {
    return (
        <footer className="bg-primary text-white font-body">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase">Program Camp</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/events/summer-coding-camp">AI &amp; Robotics</Link></li>
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/events/creative-coding-for-artists">Coding Camp</Link></li>
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/events/digital-leadership-summit">Digital Leadership</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase">Tentang</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/about">Tentang Kami</Link></li>
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/camp-stories">Cerita Camp</Link></li>
                            <li><a className="text-base text-gray-300 hover:text-white" href="#">Karir</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase">Dukungan</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/contact">Hubungi Kami</Link></li>
                            <li><Link className="text-base text-gray-300 hover:text-white" href="/faq">FAQ</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase">Ikuti Kami</h3>
                        <div className="flex mt-4 space-x-4">
                            <a className="text-gray-300 hover:text-white" href="#">
                                <span className="sr-only">Facebook</span>
                                <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path></svg>
                            </a>
                            <a className="text-gray-300 hover:text-white" href="https://www.instagram.com/futureskillscamp/">
                                <span className="sr-only">Instagram</span>
                                <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.807 2.013 10.16 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0-2a7 7 0 110 14 7 7 0 010-14zm6.406-2.31a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" fillRule="evenodd"></path></svg>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between">
                     <p className="text-base text-gray-400">
                        © 2025 futureskillscamp by{' '}
                        <a href="https://eudeka.id" target="_blank" rel="noopener noreferrer" className="hover:text-white underline">
                            eudeka.id
                        </a>
                    </p>
                    <div className="flex items-center gap-3 mt-4 md:mt-0">
                        <FooterLogo />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
