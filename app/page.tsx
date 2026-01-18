import Image from "next/image";
import Script from "next/script";
import Button from "../ui/components/Button/Button";

export default function Home() {
  return (
    <>
      <section className="main-content">
        <div className="carousel">
          <div className="carousel-image">
            <Image
              src="/images/hero-1.png"
              alt="larger header image of blueberry pie"
              width={800}
              height={400}
            />
          </div>
          <div className="carousel-image">
            <Image
              src="/images/hero-2.png"
              alt="larger header image of blueberry pie"
              width={800}
              height={400}
            />
          </div>
          <div className="carousel-image">
            <Image
              src="/images/hero-3.png"
              alt="larger header image of blueberry pie"
              width={800}
              height={400}
            />
          </div>
          <button className="carousel-button-1 active-carousel-item"></button>
          <button className="carousel-button-2"></button>
          <button className="carousel-button-3"></button>
        </div>
        <div className="focused-message">
          <div className="logo">
            <p>B</p>
          </div>
          <h2>Pies of the Week</h2>
          <p>Enjoy a weekly selection of our favorite pies</p>
        </div>
      </section>
      <section>
        <div className="pie-grid">
          <div className="pie-item">
            <Image src="/images/pie-1.png" alt="image of Classic Apple Pie" width={300} height={300} />
            <Button text="+ Add to cart" />

            <div className="pie-info">
              <h4>Classic Apple Pie</h4>
              <p>$12.95</p>
            </div>
          </div>
          <div className="pie-item">
            <Image src="/images/pie-2.png" alt="image of Pumpkin Pie" width={300} height={300} />
            <Button text="+ Add to cart" />

            <div className="pie-info">
              <h4>Classic Apple Pie</h4>
              <p>$12.95</p>
            </div>
          </div>
          <div className="pie-item">
            <Image src="/images/pie-3.png" alt="image of Chocolate Pecan Pie" width={300} height={300} />
            <Button text="+ Add to cart" />

            <div className="pie-info">
              <h4>Classic Apple Pie</h4>
              <p>$12.95</p>
            </div>
          </div>
        </div>
      </section>
      <Script src="/scripts/carousel.js" strategy="beforeInteractive" />
      <Script src="/scripts/dropdown.js" strategy="beforeInteractive" />
    </>
  );
}
