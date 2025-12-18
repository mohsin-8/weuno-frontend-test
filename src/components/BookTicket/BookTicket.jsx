import React from 'react';
import "./BookTicket.css";
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';

import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import { Autoplay } from 'swiper/modules';

const BookTicket = () => {
    return (
        <section className='book-ticket-sec'>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-12">
                        <div className='book-ticket-content'>
                            <h2 className='same-heading'>Book General Access ticket and <br /> enjoy the attractions for free</h2>
                            <div className='d-flex'>
                                <Link className='same-btn' to={"/"}>Book General Access Ticket <FaArrowRight size={20} color='#fff' /></Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-12 pe-0">
                        <div className='book-ticket-slides'>
                            <Swiper
                                slidesPerView={4}
                                loop={true}
                                spaceBetween={30}
                                centeredSlides={true}
                                autoplay={{
                                    delay: 1000,
                                    disableOnInteraction: false,
                                }}
                                modules={[Autoplay]}
                                breakpoints={{
                                    1440: {
                                        slidesPerView: 4
                                    },
                                    1366: {
                                        slidesPerView: 4
                                    },
                                    1330: {
                                        slidesPerView: 4
                                    },
                                    1300: {
                                        slidesPerView: 4
                                    },
                                    1199: {
                                        slidesPerView: 4
                                    },
                                    992: {
                                        slidesPerView: 4
                                    },
                                    768: {
                                        slidesPerView: 4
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
                                className="mySwiper"
                            >
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/hawanim-groves-city.png" className="img-fluid" alt="hawanim-groves-city" />
                                        <h3 className="same-heading">Hawanim <br /> Groves City</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/picnic-market.png" className="img-fluid" alt="picnic-market" />
                                        <h3 className="same-heading">Picnic Market</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/lucaworld.png" className="img-fluid" alt="lucaworld" />
                                        <h3 className="same-heading">Lucaworld</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/hawanim-groves-city.png" className="img-fluid" alt="hawanim-groves-city" />
                                        <h3 className="same-heading">Hawanim <br /> Groves City</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/picnic-market.png" className="img-fluid" alt="picnic-market" />
                                        <h3 className="same-heading">Picnic Market</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/lucaworld.png" className="img-fluid" alt="lucaworld" />
                                        <h3 className="same-heading">Lucaworld</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-12">
                        <div className='book-ticket-slides'>
                            <Swiper
                                slidesPerView={4}
                                loop={true}
                                spaceBetween={30}
                                centeredSlides={true}
                                autoplay={{
                                    delay: 1000,
                                    disableOnInteraction: false,
                                }}
                                modules={[Autoplay]}
                                className="mySwiper"
                            >
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/hawanim-groves-city.png" className="img-fluid" alt="hawanim-groves-city" />
                                        <h3 className="same-heading">Hawanim <br /> Groves City</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/picnic-market.png" className="img-fluid" alt="picnic-market" />
                                        <h3 className="same-heading">Picnic Market</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/lucaworld.png" className="img-fluid" alt="lucaworld" />
                                        <h3 className="same-heading">Lucaworld</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/hawanim-groves-city.png" className="img-fluid" alt="hawanim-groves-city" />
                                        <h3 className="same-heading">Hawanim <br /> Groves City</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/picnic-market.png" className="img-fluid" alt="picnic-market" />
                                        <h3 className="same-heading">Picnic Market</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/lucaworld.png" className="img-fluid" alt="lucaworld" />
                                        <h3 className="same-heading">Lucaworld</h3>
                                    </div>
                                </SwiperSlide>
                                <SwiperSlide>
                                    <div className='book-ticket-box'>
                                        <img src="/images/little-krazy.png" className="img-fluid" alt="little-krazy" />
                                        <h3 className="same-heading">Little Krazy</h3>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div> */}
        </section>
    )
}

export default BookTicket;