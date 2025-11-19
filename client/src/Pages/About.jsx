import React from "react";
import aboutMainImage from "../assets/images/about.png";
import CarouselSlide from "../Components/CarouselSlide";
import { celebrities } from "../Constants/CelebrityData";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Layout from "../Layout/Layout";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

function AboutUs() {
  const settings = {
    dots: true,
    screenY: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    lazyLoading: true,
    autoplay: true,
    speed: 500,
  };

  // Animation for hero section
  const heroControls = useAnimation();
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  React.useEffect(() => {
    if (heroInView) heroControls.start("visible");
  }, [heroControls, heroInView]);

  // Animation for slider section
  const sliderControls = useAnimation();
  const [sliderRef, sliderInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  React.useEffect(() => {
    if (sliderInView) sliderControls.start("visible");
  }, [sliderControls, sliderInView]);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <Layout>
      <section className="md:py-10 py-7 mb-10 text-white overflow-x-hidden  md:px-16 px-6 min-h-[100vh]">
        {/* hero */}
        <motion.div
          ref={heroRef}
          variants={fadeUp}
          initial="hidden"
          animate={heroControls}
          className="flex md:flex-row flex-col-reverse items-center justify-center md:gap-10 gap-7 w-full space-y-7"
        >
          <motion.div
            variants={fadeUp}
            className="md:w-1/2 w-full space-y-7"
          >
            <h1 className="text-5xl text-yellow-500 font-semibold font-inter">
              Affordable and <span className="font-nunito-sans">quality education</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-200 font-nunito-sans">
              Our goal is to provide the afoordable and quality education to the
              world. We are providing the platform for the aspiring teachers and
              students to share their skills, creativity and knowledge to each
              other to empower and contribute in the growth and wellness of
              mankind.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="md:w-1/2 w-1/7 flex items-center justify-center"
          >
            <motion.img
              style={{
                filter: "drop-shadow(0px 15px 10px rgb(0,0,0));",
                borderRadius: "1.5rem"
              }}
              alt="about main image"
              className="drop-shadow-2xl"
              src={aboutMainImage}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            />
          </motion.div>
        </motion.div>

        {/* slider */}
        <motion.div
          ref={sliderRef}
          variants={fadeUp}
          initial="hidden"
          animate={sliderControls}
          className="w-[90vw] px-0 pt-7 mt-10 rounded-lg bg-[#dc85ffb4] dark:bg-[#393d4e93] backdrop-blur-lg md:h-[350px] h-[550px]"
        >
          <Slider {...settings} className="h-full">
            {celebrities.map((details, index) => (
              <CarouselSlide details={details} key={index} />
            ))}
          </Slider>
        </motion.div>
      </section>
    </Layout>
  );
}

export default AboutUs;
