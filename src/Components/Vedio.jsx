import React from "react";
import "./styles/Vedio.scss";

const videos = [
  {
    id: 1,
    title: "Cottage Video 1",
    type: "mp4",
    url: "https://res.cloudinary.com/dxjv0gq3k/video/upload/v1697040911/vid1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1.mp4",
  },
  {
    id: 2,
    title: "Cottage Video 2",
    type: "mp4",
    url: "https://res.cloudinary.com/dxjv0gq3k/video/upload/v1697040911/vid2_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1_1.mp4",
  },
  {
    id: 3,
    title: "Cottage Video 3",
    type: "youtube",
    url: "https://www.youtube.com/embed/5BT6iKDlUgQ",
  },
];

const Vedio = () => {
  return (
    <section className="cottage-video">

      <div className="video-heading">
        <span>EXPLORE BREZORA</span>

        <h3>
          Cottage <span>Videos</span>
        </h3>

        <p>
          Discover the beauty, comfort, and experience
          of staying at Brezora.
        </p>

        <div className="video-divider">
          <span></span>
        </div>
      </div>

      <div className="video-wrapper">

        {videos.map((video, index) => (

          <article
            className="video-card"
            key={video.id}
            style={{
              "--video-index": index,
            }}
          >

            <div className="video-frame">

              {video.type === "youtube" ? (

                <iframe
                  src={video.url}
                  title={video.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />

              ) : (

                <video
                  controls
                  muted
                  playsInline
                  preload="metadata"
                >
                  <source
                    src={video.url}
                    type="video/mp4"
                  />

                  Your browser does not support HTML5 video.
                </video>

              )}

            </div>

            <div className="video-card-info">
              <span>
                VIDEO 0{video.id}
              </span>

              <h4>{video.title}</h4>
            </div>

          </article>

        ))}

      </div>

      <div className="video-footer">
        <span>BREZORA STAYS</span>
        <p>Experience comfort. Create memories.</p>
      </div>

    </section>
  );
};

export default Vedio;