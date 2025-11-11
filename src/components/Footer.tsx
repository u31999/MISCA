import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-footer-bg text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* MISCA-FLINT Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-primary">
              MISCA-FLINT
            </h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Michigan Sudanese Community Association dedicated to empowering 
              our community through compassion, service, and opportunity.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/60 hover:text-primary transition-colors duration-300">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-white/60 hover:text-primary transition-colors duration-300">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-white/60 hover:text-primary transition-colors duration-300">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-primary transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-primary transition-colors duration-300">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-primary transition-colors duration-300">
                  Programs
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-primary transition-colors duration-300">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-primary transition-colors duration-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="/reservation" className="text-white/80 hover:text-primary transition-colors duration-300">
                  Hall Reservation
                </a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-primary mt-1 flex-shrink-0" />
                <span className="text-white/80 text-sm">
                  Flint, Michigan<br />
                  United States
                </span>
              </div>
              {/* TODO: Add phone number 
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-primary flex-shrink-0" />
                <span className="text-white/80 text-sm">
                  (810) 555-0123
                </span>
              </div>
              */}
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-primary flex-shrink-0" />
                <span className="text-white/80 text-sm">
                info@miscaflint.com
                </span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © 2024 MISCA-FLINT. All rights reserved. Empowering our community with compassion and vision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;