import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const ResponsiveSlider = () => {
  return (
    <div>
      <h2> Responsive </h2>
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={10}
        slidesPerView={1}
        slidesPerGroup={1}
        breakpoints={{
          480: {
            slidesPerView: 1,
            slidesPerGroup: 1,
          },
          600: {
            slidesPerView: 2,
            slidesPerGroup: 2,
          },
          1024: {
            slidesPerView: 3,
            slidesPerGroup: 3,
          },
          1280: {
            slidesPerView: 4,
            slidesPerGroup: 4,
          },
        }}
      >
        <SwiperSlide>
          <h3>1</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>2</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>3</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>4</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>5</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>6</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>7</h3>
        </SwiperSlide>
        <SwiperSlide>
          <h3>8</h3>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default ResponsiveSlider;
