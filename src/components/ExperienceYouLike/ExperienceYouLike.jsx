import React from 'react';
import "./ExperienceYouLike.css";
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/free-mode';
import { Autoplay } from 'swiper/modules';

const ExperienceYouLike = () => {
    return (
        <section className='experience-u-like-sec'>
            <div className="container-fluid">
                <div className="row align-items-center">
                    <div className="col-lg-4">
                        <div className='experience-u-like-content'>
                            <h2 className='same-heading'>Curate your experience <br /> as you like</h2>
                            <div className='mt-4 d-flex align-items-center'>
                                <Link className='same-btn' to={"/"}>Book Tickets <FaArrowRight size={20} color='#fff' /></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8 pe-0">
                        <Swiper
                            slidesPerView={3}
                            spaceBetween={30}
                            centeredSlides={true}
                            loop={true}
                            speed={600}
                            slideToClickedSlide={true}
                            watchSlidesProgress={true}
                            autoplay={{
                                delay: 1500,
                                disableOnInteraction: false,
                            }}
                            modules={[Autoplay]}
                            breakpoints={{
                                1440: {
                                    slidesPerView: 3
                                },
                                1366: {
                                    slidesPerView: 3
                                },
                                1330: {
                                    slidesPerView: 3
                                },
                                1300: {
                                    slidesPerView: 3
                                },
                                1199: {
                                    slidesPerView: 3
                                },
                                992: {
                                    slidesPerView: 3
                                },
                                768: {
                                    slidesPerView: 3
                                },
                                575: {
                                    slidesPerView: 2
                                },
                                440: {
                                    slidesPerView: 2
                                },
                                428: {
                                    slidesPerView: 2
                                },
                                400: {
                                    slidesPerView: 2
                                },
                                390: {
                                    slidesPerView: 2
                                },
                                375: {
                                    slidesPerView: 2
                                },
                                360: {
                                    slidesPerView: 2
                                }
                            }}
                            className="experienceSwiper"
                        >
                            <SwiperSlide>
                                <div className='experience-u-like-slide-item'>
                                    <img src="/images/hawanim-groves-city.png" alt="hawanim-groves-city" />
                                    <div className='experience-u-like-slide-item-content'>
                                        <h4 className='same-heading'>Restaurants</h4>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='experience-u-like-slide-item'>
                                    <img src="/images/experience.png" alt="experience" />
                                    <div className='experience-u-like-slide-item-content'>
                                        <h4 className='same-heading'>Experience</h4>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='experience-u-like-slide-item'>
                                    <img src="/images/events.png" alt="events" />
                                    <div className='experience-u-like-slide-item-content'>
                                        <h4 className='same-heading'>Events</h4>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='experience-u-like-slide-item'>
                                    <img src="/images/hawanim-groves-city.png" alt="hawanim-groves-city" />
                                    <div className='experience-u-like-slide-item-content'>
                                        <h4 className='same-heading'>Restaurants</h4>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='experience-u-like-slide-item'>
                                    <img src="/images/experience.png" alt="experience" />
                                    <div className='experience-u-like-slide-item-content'>
                                        <h4 className='same-heading'>Experience</h4>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className='experience-u-like-slide-item'>
                                    <img src="/images/events.png" alt="events" />
                                    <div className='experience-u-like-slide-item-content'>
                                        <h4 className='same-heading'>Events</h4>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ExperienceYouLike;