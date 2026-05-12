function VideoModal({ video, closeModal }) {

  if (!video) return null;

  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={closeModal}
        >
          ✕
        </button>

        <video
          src={video.src}
          controls
          autoPlay
        />

        <h2>{video.title}</h2>

      </div>

    </div>
  );
}

export default VideoModal;