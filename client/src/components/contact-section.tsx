import { motion } from "framer-motion";
import { portfolioData } from "@/lib/portfolio-data";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";

const ContactSection = () => {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="py-20 bg-red-100 text-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-400/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary mb-4">Get In Touch</h2>
          <p className="text-lg text-slate-600">Let's discuss opportunities and collaborations</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
      <h3 className="text-2xl font-bold text-secondary mb-8">Contact Information</h3>
      
      {/* Centered */}
      <div className="space-y-6 mx-auto w-fit text-left">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-secondary">Email</h4>
            <a
              href={`mailto:${personal.email}`}
              className="text-slate-600 hover:text-primary transition-colors"
            >
              {personal.email}
            </a>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Linkedin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-secondary">LinkedIn</h4>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-primary transition-colors"
            >
              Connect with me
            </a>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <Github className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-secondary">GitHub</h4>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-primary transition-colors"
            >
              View my repositories
            </a>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="font-semibold text-secondary">Location</h4>
            <p className="text-slate-600">{personal.location}</p>
          </div>
        </div>
      </div>
    </motion.div>

      </div>
    </section>
  );
};

export default ContactSection;
