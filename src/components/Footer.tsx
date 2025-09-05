import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-bakery-brown text-bakery-brown-foreground py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">B</span>
              </div>
              <span className="text-xl font-bold">Bella Bakes</span>
            </div>
            <p className="text-bakery-brown-foreground/80">
              Creating sweet moments and lasting memories with our handcrafted desserts.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-bakery-brown-foreground/80 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#products" className="text-bakery-brown-foreground/80 hover:text-primary transition-colors">Products</a></li>
              <li><a href="#about" className="text-bakery-brown-foreground/80 hover:text-primary transition-colors">About</a></li>
              <li><a href="#contact" className="text-bakery-brown-foreground/80 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-bakery-brown-foreground/80">123 Bakery Lane, Sweet City</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm text-bakery-brown-foreground/80">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm text-bakery-brown-foreground/80">hello@bellabakes.com</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-bakery-brown-foreground/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-bakery-brown-foreground/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-bakery-brown-foreground/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-bakery-brown-foreground/20 pt-8 text-center">
          <p className="text-bakery-brown-foreground/60">
            © 2024 Bella Bakes. All rights reserved. Made with ❤️ for dessert lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;