// Footer.jsx
import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-100 text-gray-700 border-t">
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">

                {/* Column 1 */}
                <div>
                    <h3 className="font-semibold mb-3">Support</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:underline">Help Centre</a></li>
                        <li><a href="#" className="hover:underline">AirCover</a></li>
                        <li><a href="#" className="hover:underline">Anti-discrimination</a></li>
                        <li><a href="#" className="hover:underline">Disability support</a></li>
                        <li><a href="#" className="hover:underline">Cancellation options</a></li>
                    </ul>
                </div>

                {/* Column 2 */}
                <div>
                    <h3 className="font-semibold mb-3">Hosting</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:underline">Airbnb your home</a></li>
                        <li><a href="#" className="hover:underline">AirCover for Hosts</a></li>
                        <li><a href="#" className="hover:underline">Hosting resources</a></li>
                        <li><a href="#" className="hover:underline">Community forum</a></li>
                        <li><a href="#" className="hover:underline">Hosting responsibly</a></li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h3 className="font-semibold mb-3">Airbnb</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:underline">Newsroom</a></li>
                        <li><a href="#" className="hover:underline">Careers</a></li>
                        <li><a href="#" className="hover:underline">Investors</a></li>
                        <li><a href="#" className="hover:underline">Gift cards</a></li>
                        <li><a href="#" className="hover:underline">Airbnb.org emergency stays</a></li>
                    </ul>
                </div>

                {/* Column 4 */}
                <div>
                    <h3 className="font-semibold mb-3">Community</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:underline">Diversity & Belonging</a></li>
                        <li><a href="#" className="hover:underline">Accessibility</a></li>
                        <li><a href="#" className="hover:underline">Invite friends</a></li>
                        <li><a href="#" className="hover:underline">Airbnb.org</a></li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t py-6 px-6 text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
                <p>© {new Date().getFullYear()} Airbnb, Inc. · Privacy · Terms · Sitemap</p>
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a href="#" className="hover:underline">English (IN)</a>
                    <a href="#" className="hover:underline">₹ INR</a>
                    <a href="#" className="hover:underline">Support & resources</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;






