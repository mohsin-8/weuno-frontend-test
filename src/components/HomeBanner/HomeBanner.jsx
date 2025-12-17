import React, { useState } from 'react';
import "./HomeBanner.css";
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa6";

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination, Autoplay } from 'swiper/modules';

const banners = [
    "/images/banner-image.png",
    "/images/banner-image1.jpg",
    "/images/banner-image.png",
    "/images/banner-image1.jpg",
];

const HomeBanner = () => {
    const [activeBg, setActiveBg] = useState(banners[0]);

    return (
        <section
            className='home-banner'
            style={{ backgroundImage: `url(${activeBg})` }}
        >
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <Swiper
                            slidesPerView={1}
                            spaceBetween={30}
                            loop={true}
                            autoplay={{
                                delay: 2500,
                                disableOnInteraction: false,
                            }}
                            pagination={{ clickable: true }}
                            modules={[Pagination, Autoplay]}
                            onSlideChange={(swiper) => {
                                setActiveBg(banners[swiper.realIndex]);
                            }}
                        >
                            {banners.map((_, index) => (
                                <SwiperSlide key={index}>
                                    <div className='home-banner-slides'>
                                        <h4>KHAWAJA YANNI</h4>
                                        <h1>The new <br /> era of luxury</h1>
                                        <p>
                                            Lorem Ipsum is simply dummy text of the printing and <br />
                                            typesetting industry.
                                        </p>

                                        <div className='home-banner-btn'>
                                            <Link to="/">
                                                Book reservation now <FaArrowRight size={20} color='#fff' />
                                            </Link>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                    <div className="col-lg-6"></div>
                </div>
            </div>
        </section>
    );
};

export default HomeBanner;