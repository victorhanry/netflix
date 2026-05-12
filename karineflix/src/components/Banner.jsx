import { useEffect, useState } from "react";

function Banner() {

  const banners = [

    {
      title: "Nossa História",
      description:
        "A melhor série já criada. Cheia de momentos inesquecíveis.",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2070"
    },

    {
      title: "Temporada 2025",
      description:
        "Novos momentos, novas memórias e muito amor.",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=2070"
    },

    {
      title: "Momentos Inesquecíveis",
      description:
        "Cada episódio guarda uma memória especial.",
      image:
        "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=2070"
    }

  ];

  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentBanner((prev) =>
        prev === banners.length - 1 ? 0 : prev + 1
      );

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <header
      className="banner"
      style={{
        background: `
          linear-gradient(to top, #141414, transparent),
          linear-gradient(to right, rgba(0,0,0,0.8), transparent),
          url(${banners[currentBanner].image})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "1s"
      }}
    >

      <div className="banner-content">

        <h1>{banners[currentBanner].title}</h1>

        <p>{banners[currentBanner].description}</p>

        <div className="banner-buttons">

          <button className="play-btn">
            ▶ Assistir
          </button>

          <button className="info-btn">
            Mais informações
          </button>

        </div>

      </div>

    </header>
  );
}

export default Banner;