
import Link from "next/link";
import FooterLogo from "../footer-logo";

const Footer = ({ settings }: { settings: any }) => {
    const defaultFooterData = {
        footerColumns: [
            {
                title: "Program Camp",
                links: [
                    { label: "AI & Robotics", url: "/events/summer-coding-camp" },
                    { label: "Coding Camp", url: "/events/creative-coding-for-artists" },
                    { label: "Digital Leadership", url: "/events/digital-leadership-summit" },
                ]
            },
            {
                title: "Tentang",
                links: [
                    { label: "Tentang Kami", url: "/about" },
                    { label: "Cerita Camp", url: "/camp-stories" },
                    { label: "Karir", url: "#" },
                ]
            },
            {
                title: "Dukungan",
                links: [
                    { label: "Hubungi Kami", url: "/contact" },
                    { label: "FAQ", url: "/faq" },
                ]
            }
        ],
        footerSocialLinks: {
            tiktok: "https://www.tiktok.com/@futureskillscamp",
            instagram: "https://www.instagram.com/futureskillscamp/",
        },
        footerCopyright: "© 2025 futureskillscamp by eudeka.id"
    };

    const footerData = settings || defaultFooterData;
    const { footerColumns, footerSocialLinks, footerCopyright, footerLogoUrl } = footerData;


    return (
        <footer className="bg-primary text-white font-body">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {footerColumns?.map((column: any, index: number) => (
                        <div key={index}>
                            <h3 className="text-sm font-bold tracking-wider uppercase">{column.title}</h3>
                            <ul className="mt-4 space-y-2">
                                {column.links?.map((link: any, linkIndex: number) => (
                                    <li key={linkIndex}><Link className="text-base text-gray-300 hover:text-white" href={link.url}>{link.label}</Link></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div>
                        <h3 className="text-sm font-bold tracking-wider uppercase">Ikuti Kami</h3>
                        <div className="flex mt-4 space-x-4">
                            {footerSocialLinks?.tiktok && (
                                <a className="text-gray-300 hover:text-white" href={footerSocialLinks.tiktok}>
                                    <span className="sr-only">TikTok</span>
                                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.86-.95-6.69-2.81-1.75-1.76-2.59-4.16-2.6-6.69.02-2.52 1-4.93 2.62-6.75 1.78-1.99 4.4-3.1 7.1-2.91.01.01 0 3.93-.01 3.93.01 1.49-.58 2.95-1.61 4.03-1.06 1.1-2.52 1.61-4.01 1.52-.29-.01-.58-.06-.86-.13-.58-.15-1.16-.38-1.71-.69-.42-.23-.82-.51-1.2-.82-.09-.08-.18-.17-.26-.25-.01-.01.01-.01.01-.01.01-.01.01-.01.01 0 .08-.08.16-.16.23-.24.4-.31.81-.59 1.23-.82.58-.27 1.18-.49 1.79-.68.61-.19 1.23-.3 1.85-.31 1.5-.04 2.99.55 4.07 1.61.01-.01.01-3.92.01-3.92z"/></svg>
                                </a>
                            )}
                            {footerSocialLinks?.instagram && (
                                <a className="text-gray-300 hover:text-white" href={footerSocialLinks.instagram}>
                                    <span className="sr-only">Instagram</span>
                                    <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.807 2.013 10.16 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0-2a7 7 0 110 14 7 7 0 010-14zm6.406-2.31a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" fillRule="evenodd"></path></svg>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between">
                     <p className="text-base text-gray-400">
                        {footerCopyright}
                    </p>
                    <div className="flex items-center gap-3 mt-4 md:mt-0">
                        <FooterLogo logoUrl={footerLogoUrl} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
