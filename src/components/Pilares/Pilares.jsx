function Pilares() {
    return (
        <section>
            <div className="heading">
                <div>
                    <h2 className="heading__title">Popular Destinatios</h2>
                    <p className="heading__paragraph">Most popular destinations around the world, from historical places to
                        natural wonders.
                    </p>
                </div>
                <div className="heading__actions">
                    <button className="heading__button heading__button--izq">
                        {"<"} </button>
                    <button className="heading__button">{">"}</button>
                </div>
            </div>
            <article className="destination">
                <div className="destination__card destination__card--url1">
                    <p className="destination__title">Rialto Bridge</p>
                    <p className="destination__subTitle">Venice, Italy</p>
                </div>
                <div className="destination__card destination__card--url2">
                    <p className="destination__title">Sea of Orange Tiles</p>
                    <p className="destination__subTitle">Lisbon, Portugal</p>
                </div>
                <div className="destination__card destination__card--url3">
                    <p className="destination__title">Millennium Bridge</p>
                    <p className="destination__subTitle">London, United Kingdom</p>
                </div>
                <div className="destination__card destination__card--url4">
                    <p className="destination__title">Monument of Berlin</p>
                    <p className="destination__subTitle">Berlin, Germany</p>
                </div>
            </article>
        </section>
    );
}

export default Pilares;