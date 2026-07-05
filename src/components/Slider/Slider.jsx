import slicer1 from '../../assets/img/slider/img1.jpg';
import slicer2 from '../../assets/img/slider/img2.jpg';
import slicer3 from '../../assets/img/slider/img3.jpg';
function Slider() {
    return (
        <section>
            <div className="heading">
                <div>
                    <h2 className="heading__title">Travel Moments</h2>
                    <p className="heading__paragraph">Stories told through every destination</p>
                </div>
            </div>

            <div id="carouselExampleCaptions" className="carousel slide">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0"
                        className="active" aria-current="true" aria-label="Slide 1"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1"
                        aria-label="Slide 2"></button>
                    <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2"
                        aria-label="Slide 3"></button>
                </div>
                <div className="carousel carousel-inner">
                    <div className="carousel__card carousel-item active">
                        <img src={slicer1} className="carousel__img d-block mx-auto "
                            alt="Ghent City Hall, Belgium" />
                        <div className="carousel-caption d-md-block">
                            <h5 className="carousel__text">Ghent City Hall, Belgium</h5>
                        </div>
                    </div>
                    <div className="carousel__card carousel-item">
                        <img src={slicer2} className="carousel__img d-block mx-auto"
                            alt="Dubrovnik City Walls, Croatia" />
                        <div className="carousel-caption d-md-block">
                            <h5 className="carousel__text">Dubrovnik City Walls, Croatia</h5>
                        </div>
                    </div>
                    <div className="carousel__card carousel-item">
                        <img src={slicer3} className="carousel__img d-block mx-auto"
                            alt="Canals of Amsterdam, Netherlands" />
                        <div className="carousel-caption d-md-block">
                            <h5 className="carousel__text">Canals of Amsterdam, Netherlands</h5>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Slider;