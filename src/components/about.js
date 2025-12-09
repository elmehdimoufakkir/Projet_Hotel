import { about } from "../data/data";
import RotatingCarousel from "../components/RotatingCarousel";

export default function About() {
  return (
    <>
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h6 className="section-title text-start text-primary text-uppercase">
                À propos
              </h6>
              <h1 className="mb-4">
                Bienvenue à{" "}
                <span className="text-primary text-uppercase">Barcelo</span>
              </h1>
              <p className="mb-4">
                Notre hôtel vous ouvre ses portes dans une ambiance chaleureuse,
                conviviale et familiale...
              </p>

              <div className="row g-3 pb-4">
                {about.map((item, key) => (
                  <div className="col-sm-4 wow fadeIn" data-wow-delay="0.1s">
                    <div className="border rounded p-1">
                      <div className="border rounded text-center p-4">
                        {item.icon}
                        <h2 className="mb-1">{item.count}</h2>
                        <p className="mb-0">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <a className="btn btn-primary py-3 px-5 mt-2" href="#">
                Découvrir plus
              </a>
            </div>

            {/* ---- RIGHT SIDE: replace images with 3D animation ---- */}
            <div className="col-lg-6 d-flex justify-content-center">
              <RotatingCarousel />
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
