import React, { Suspense, lazy, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { getProjects } from '../services/api';
import { ArrowRight } from "lucide-react";
import CountUp from "react-countup";
import { HiOutlineLightBulb, HiOutlineCheckCircle, HiOutlineAdjustments } from "react-icons/hi";
import home11 from "../assets/home11.webp";
import home22 from "../assets/home22.webp";
import home33 from "../assets/home33.webp";
import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";
import service3 from "../assets/service3.webp";
import choose from "../assets/choose_us.webp";
import Your from "../assets/Your.webp";

import homepage2 from "../assets/homepage2.webm";
import './Home.css'; // Import the external CSS file

const ServiceCard = lazy(() => import("../components/ServiceCard"));
const ProjectCard = lazy(() => import("../components/ProjectCard"));

const stats = [
  { value: "5,000+", label: "Installations" },
  { value: "25,000+", label: "kW Installed" },
  { value: "98%", label: "Customer Satisfaction" },
  { value: "15+", label: "Years Experience" },
];

const services = [
  {
    id: 1,
    title: "RESIDENTIAL SOLAR INSTALLATION",
    description: "Custom solar solutions designed specifically for your home, reducing energy bills while increasing property value.",
    benefits: [
      "Customized residential systems",
      "Reduced energy costs",
      "Tax incentives assistance",
      "Minimal installation disruption"
    ],
    image: service1,
  },
  {
    id: 2,
    title: "COMMERCIAL SOLAR SYSTEMS",
    description: "Scalable solar solutions for businesses of all sizes, providing significant long-term energy savings.",
    benefits: [
      "Customized commercial-scale systems",
      "Reduced operational expenses",
      "Tax incentives and rebates assistance",
      "Minimal business disruption during installation",
      "Advanced monitoring and maintenance"
    ],
    image: service2,
  },
  {
    id: 3,
    title: "SOLAR BATTERY STORAGE",
    description: "Maximize your solar investment with advanced battery storage systems that ensure power even when the sun isn't shining.",
    benefits: [
      "Reliable energy backup",
      "Optimized solar utilization",
      "Scalable capacity solutions",
      "Remote industrial monitoring"
    ],
    image: service3,
  },
  {
    id: 4,
    title: "ROOFTOP SOLAR ON-GRID FACILITY",
    description: "Efficient on-grid solar systems for rooftops, seamlessly integrated with the utility grid to optimize energy usage and reduce costs.",
    benefits: [
      "Grid-tied industrial efficiency",
      "Seamless utility integration",
      "Cost-effective power generation",
      "Scalable rooftop deployments"
    ],
    image: service1,
  },
  {
    id: 5,
    title: "BATTERY OFF-GRID STORAGE",
    description: "Reliable off-grid battery storage solutions to ensure uninterrupted power supply in remote or independent setups.",
    benefits: [
      "Remote site reliability",
      "Independent power independence",
      "Industrial backup solutions",
      "Custom capacity engineering"
    ],
    image: service2,
  },
  {
    id: 6,
    title: "ROOFTOP SOLAR REPAIR AND SERVICE",
    description: "Expert repair and maintenance services for rooftop solar systems to ensure optimal performance and longevity.",
    benefits: [
      "Industrial-grade inspections",
      "Preventive maintenance programs",
      "Rapid response repairs",
      "Performance optimization"
    ],
    image: service2,
  },
  {
    id: 7,
    title: "ALL SOLAR ACCESSORIES",
    description: "Comprehensive range of solar accessories, including panels, inverters, and mounting systems, to enhance your solar setup.",
    benefits: [
      "Industrial component sourcing",
      "Custom mounting solutions",
      "High-performance inverters",
      "Complete system integration"
    ],
    image: service3,
  },
];

const Home = () => {
  const [recentProjects, setRecentProjects] = useState([]);

  const testimonials = [
    {
      name: "John Smith",
      role: "Homeowner",
      quote:
        "The team at Vista Solar was professional from start to finish. Our energy bills have decreased significantly since installation.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Sarah Johnson",
      role: "Business Owner",
      quote:
        "Investing in solar for our office building was one of the best decisions we've made. The ROI has been impressive.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Michael Chen",
      role: "Property Manager",
      quote:
        "We've worked with several solar companies, but Vista Solar's attention to detail and quality of work stands out from the rest.",
      avatar: "https://randomuser.me/api/portraits/men/67.jpg",
    },
  ];

  useEffect(() => {
    (async () => {
      try {
        const p = await getProjects();
        setRecentProjects(p.slice(0, 6));
      } catch {}
    })();
  }, []);

  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { delay: 0.3, duration: 0.5 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.5, ease: "easeOut" },
    }),
  };

  // Animation variants for Why Choose section
  const whyContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const whyItemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.6, 0.05, 0.01, 0.9],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 100, scale: 0.8 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9],
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <div className="home-root">
      {/* Hero Section */}
      <section className="hero-section">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src={homepage2} type="video/webm" />
          <source src="fallback.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.h1 className="hero-title11" variants={heroVariants} initial="hidden" animate="visible">
            Powering a <br /> Sustainable Future
          </motion.h1>
          <motion.p className="hero-subtitle12" variants={heroVariants} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
            Leading the way in innovative solar solutions for homes and businesses
            with cutting-edge technology and unmatched expertise.
          </motion.p>
          <motion.div variants={heroVariants} initial="hidden" animate="visible" transition={{ delay: 0.4 }}>
            <Link to="/contact" className="hero-cta11">
              Get a Free Quote
              <ArrowRight size={20} className="hero-cta-icon" />
            </Link>
          </motion.div>
        </div>
        <motion.div className="scroll-indicator" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          <div className="scroll-dot-container">
            <motion.div className="scroll-dot" animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-bg">
          <div className="stats-glow-1" />
          <div className="stats-glow-2" />
        </div>
        <motion.h2 className="stats-title" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          Our Impact By The Numbers
        </motion.h2>
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.08, rotate: 1 }}
              className="stat-card"
            >
              <motion.p className="stat-value" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 + idx * 0.2 }}>
                <CountUp end={parseInt(stat.value.replace(/\D/g, ""))} duration={3} />+
              </motion.p>
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Vista Solar */}
      <section className="why-section">
        <motion.div
          className="why-container"
          variants={whyContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="why-content">
            <motion.div variants={whyItemVariants}>
              <h2 className="why-title11">Why Choose Vista Solar?</h2>
              <p className="why-subtitle">We provide comprehensive solar solutions with a focus on quality, efficiency, and sustainability.</p>
            </motion.div>
            <div className="why-grid">
              {[
                {
                  title: "Expertise & Experience",
                  desc: "Our team brings years of experience in solar installations across various environments.",
                  icon: <HiOutlineLightBulb className="why-icon why-icon-light" />,
                },
                {
                  title: "Quality Materials",
                  desc: "We use only the highest quality solar panels and equipment for maximum efficiency and longevity.",
                  icon: <HiOutlineCheckCircle className="why-icon why-icon-check" />,
                },
                {
                  title: "Customized Solutions",
                  desc: "Every solar installation is tailored to your specific needs and property requirements.",
                  icon: <HiOutlineAdjustments className="why-icon why-icon-adjust" />,
                },
                 {
                  title: "Sustainable Energy Focus",
                  desc: "Our commitment to sustainability ensures eco-friendly solutions for a greener future.",
                  icon: <HiOutlineAdjustments className="why-icon why-icon-leaf" />,
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="why-card"
                  variants={whyItemVariants}
                  whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                >
                  {item.icon}
                  <h3 className="why-card-title">{item.title}</h3>
                  <p className="why-card-desc">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div
            className="why-image"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{ once: true }}
          >
            <img
              src={Your}
              alt="Solar Installation"
              className="why-image-content"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Our Services */}
      <section className="services-section">
        <div className="services-deco-1" />
        <div className="services-deco-2" />
        <div className="services-container">
          <motion.div
            className="services-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="services-title13">Our Services</h2>
            <p className="services-subtitle">
              Comprehensive solar solutions for residential and commercial properties.
            </p>
          </motion.div>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="services-slider"
          >
            {services.map((service, idx) => (
              <SwiperSlide key={service.id}>
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: idx * 0.2, type: "spring" }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="service-card-wrapper"
                >
                  <Suspense fallback={<div className="loading">Loading...</div>}>
                    <div className="service-card-image">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="service-image"
                      />
                    </div>
                    <div className="service-card-content">
                      <h3 className="service-card-title">{service.title}</h3>
                      <p className="service-card-description">{service.description}</p>
                      <ul className="service-card-list">
                        {service.benefits.map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  </Suspense>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
          <motion.div
            className="services-cta"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Link to="/services" className="services-cta-button">
              View All Services
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="projects-section">
        <div className="projects-container">
          <motion.div className="projects-header" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <h2 className="projects-title13">Recent Projects</h2>
            <p className="projects-subtitle">
              Take a look at some of our recent solar installations.
            </p>
          </motion.div>
          <div className="projects-grid">
            {recentProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                custom={idx}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Suspense fallback={<div>Loading...</div>}>
                  <ProjectCard
                    title={project.title}
                    location={project.location}
                    image={project.image?.startsWith('/') ? `http://localhost:5000${project.image}` : project.image}
                  />
                </Suspense>
              </motion.div>
            ))}
          </div>
          <div className="projects-cta">
            <Link to="/projects" className="projects-cta-button">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <motion.div
            className="testimonials-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="testimonials-title">What Our Clients Say</h2>
            <p className="testimonials-subtitle">
              Hear directly from our satisfied customers about their experience
              with Vista Solar.
            </p>
          </motion.div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: (i) => ({
                    opacity: 1,
                    y: 0,
                    transition: {
                      delay: i * 0.2,
                      duration: 0.5,
                      ease: "easeOut",
                    },
                  }),
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="testimonial-card"
              >
                <div className="testimonial-top">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="testimonial-avatar"
                  />
                  <div>
                    <h3 className="testimonial-name">{testimonial.name}</h3>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta-section">
        <div className="final-cta-container">
          <motion.h2 className="final-cta-title" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="final-cta-title-line1">Ready to Switch to Solar?</span>
            <span className="final-cta-title-line2">
              Contact us today for a free consultation and quote. Join thousands of satisfied customers who are saving money while helping the environment.
            </span>
          </motion.h2>
          <motion.div className="final-cta-button-wrapper" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <Link to="/contact" className="final-cta-button">
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;