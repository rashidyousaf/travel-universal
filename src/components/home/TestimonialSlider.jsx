import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y, Keyboard } from "swiper/modules";
import { Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import { agencyConfig as c } from "../../config/agency.config";
import { SectionHeading } from "../common/UI";
export default function TestimonialSlider() {
  return (
    <section className="section testimonials">
      <div className="container">
        <SectionHeading {...c.copy.testimonials} />
        <Swiper
          modules={[Pagination, A11y, Keyboard]}
          keyboard={{ enabled: true }}
          pagination={{ clickable: true }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 760: { slidesPerView: 2 } }}
        >
          {c.testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="testimonial">
                <Quote size={27} />
                <blockquote>{t.quote}</blockquote>
                <div>
                  <span className="avatar">{t.name.slice(0, 1)}</span>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.detail}</small>
                  </span>
                  {t.demo && <span className="demo-badge">DEMO</span>}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <p className="demo-disclaimer">{c.copy.testimonials.disclaimer}</p>
      </div>
    </section>
  );
}
