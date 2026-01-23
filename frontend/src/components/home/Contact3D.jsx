import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { brandInfo } from '../../data/mock';

const Contact3D = () => {
  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0a1a 0%, #030014 100%)' }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Visit Our{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Showroom
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience our mattresses in person at our Hyderabad showroom
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden h-[400px]"
            style={{
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5!2d78.4367!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sSN%20Mattresses!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="SN Mattresses Location"
            />
            {/* Glassmorphism Overlay Card */}
            <div
              className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl"
              style={{
                background: 'rgba(3,0,20,0.8)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)' }}
                >
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">SN MATTRESSES</p>
                  <p className="text-gray-400 text-sm">Kishan Bagh, Hyderabad</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-4"
          >
            {/* Phone */}
            <a href={`tel:${brandInfo.phone}`}>
              <motion.div
                whileHover={{ scale: 1.02, borderColor: 'rgba(6,182,212,0.5)' }}
                className="p-6 rounded-2xl flex items-center gap-4 cursor-pointer transition-all"
                style={{
                  background: 'linear-gradient(135deg, rgba(6,182,212,0.1) 0%, rgba(6,182,212,0.05) 100%)',
                  border: '1px solid rgba(6,182,212,0.2)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' }}
                >
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">Call Us</h4>
                  <p className="text-cyan-400 font-medium">{brandInfo.phone}</p>
                  <p className="text-gray-500 text-sm">Tap to call directly</p>
                </div>
              </motion.div>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${brandInfo.whatsapp}?text=Hi, I'm interested in your mattresses`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{ scale: 1.02, borderColor: 'rgba(37,211,102,0.5)' }}
                className="p-6 rounded-2xl flex items-center gap-4 cursor-pointer transition-all"
                style={{
                  background: 'linear-gradient(135deg, rgba(37,211,102,0.1) 0%, rgba(37,211,102,0.05) 100%)',
                  border: '1px solid rgba(37,211,102,0.2)',
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)' }}
                >
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">WhatsApp Chat</h4>
                  <p className="text-green-400 font-medium">Quick Response</p>
                  <p className="text-gray-500 text-sm">Chat with us instantly</p>
                </div>
              </motion.div>
            </a>

            {/* Address */}
            <div
              className="p-6 rounded-2xl flex items-start gap-4"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(139,92,246,0.05) 100%)',
                border: '1px solid rgba(139,92,246,0.2)',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' }}
              >
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">Store Address</h4>
                <p className="text-gray-400 text-sm mt-1">{brandInfo.address}</p>
              </div>
            </div>

            {/* Hours */}
            <div
              className="p-6 rounded-2xl flex items-center gap-4"
              style={{
                background: 'linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(236,72,153,0.05) 100%)',
                border: '1px solid rgba(236,72,153,0.2)',
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)' }}
              >
                <Clock className="w-7 h-7 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-lg">Working Hours</h4>
                <p className="text-gray-400">Mon - Sat: 9:00 AM - 9:00 PM</p>
                <p className="text-gray-400">Sunday: 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact3D;
