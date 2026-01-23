import React from "react";
import { motion } from "framer-motion";
import { Award, Factory, Users, Target, Heart, Truck } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import MobileFloatingCTA from "../components/layout/MobileFloatingCTA";
import { brandInfo } from "../data/mock";

const AboutPage = () => {
  const stats = [
    { label: "Happy Customers", value: "5000+" },
    { label: "Years Experience", value: "15+" },
    { label: "Products Range", value: "50+" },
    { label: "Google Rating", value: "4.9" }
  ];

  const values = [
    {
      icon: Award,
      title: "Premium Quality",
      description: "We use only the finest materials and advanced manufacturing techniques to create mattresses that exceed industry standards."
    },
    {
      icon: Factory,
      title: "Own Manufacturing",
      description: "As direct manufacturers, we control every aspect of production, ensuring consistent quality and competitive pricing."
    },
    {
      icon: Target,
      title: "Customer Focus",
      description: "Your comfort is our priority. We work closely with customers to understand and meet their specific sleep needs."
    },
    {
      icon: Heart,
      title: "Passion for Sleep",
      description: "We're passionate about helping people achieve better sleep through innovative mattress designs and materials."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our experienced team brings decades of combined expertise in mattress design, manufacturing, and customer service."
    },
    {
      icon: Truck,
      title: "Reliable Delivery",
      description: "Free delivery and professional installation across Hyderabad, ensuring your mattress arrives in perfect condition."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              About SN Mattresses
            </h1>
            <p className="text-blue-200 text-lg max-w-2xl mx-auto">
              Hyderabad's trusted mattress manufacturer, delivering quality sleep solutions since 2009
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-blue-600">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Crafting Dreams Since 2009
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  {brandInfo.name} was founded with a simple mission: to provide premium quality mattresses at honest prices. What started as a small workshop in Hyderabad has grown into one of the city's most trusted mattress manufacturers.
                </p>
                <p>
                  As an own manufacturer, we have complete control over the quality of our products. Every mattress that leaves our facility goes through rigorous quality checks to ensure it meets our high standards.
                </p>
                <p>
                  Our commitment to customer satisfaction has earned us a 4.9-star rating from over 118 happy customers. We believe that everyone deserves a good night's sleep, which is why we offer mattresses across all price ranges without compromising on quality.
                </p>
                <p>
                  Whether you're looking for memory foam, orthopedic support, or a luxurious hotel-style mattress, we have something for everyone. Plus, being direct manufacturers allows us to offer wholesale prices to both retail and bulk buyers.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=500&fit=crop"
                alt="Our Manufacturing"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-2xl p-6 shadow-xl">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-blue-200">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
              What Drives Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our core values shape everything we do, from manufacturing to customer service
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Wholesale & Bulk Orders
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">
              Are you a hotel, hostel, or retailer? We offer special wholesale pricing for bulk orders. Contact us for custom quotes and exclusive deals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${brandInfo.phone}`}>
                <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors">
                  Call for Wholesale Rates
                </button>
              </a>
              <a
                href={`https://wa.me/${brandInfo.whatsapp}?text=Hi, I'm interested in bulk/wholesale mattress orders`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="px-8 py-4 bg-blue-700 text-white font-semibold rounded-xl hover:bg-blue-800 transition-colors">
                  WhatsApp for Quotes
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <MobileFloatingCTA />
    </div>
  );
};

export default AboutPage;
