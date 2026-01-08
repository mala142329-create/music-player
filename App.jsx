import { useRef, useState, useEffect } from "react";

export default function App() {
  const audioRef = useRef(null);

  //  songs list
  const songs = [
    { title: "EnMoochava", src: "/EnMoochu.mp3" },
    { title: "KannuKulla", src: "/KannuKulla.mp3" },
    { title: "OorumBlood", src: "/OorumBlood.mp3" },
    { title: "Powerhouse", src: "/Powerhouse.mp3" },
    { title: "Singari", src: "/Singari.mp3" },
  ];

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // play / pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // when song changes → reset time & play
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.load();
    audio.play();
    setIsPlaying(true);
  }, [currentSongIndex]);

  // progress update
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setMeta = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setMeta);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setMeta);
    };
  }, []);

  // seek
  const handleSeek = (e) => {
    const time = Number(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const formatTime = (time) => {
    if (!time) return "00:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div className="app">
      <h1>🎵 Simple Music Player</h1>

      <audio ref={audioRef} src={songs[currentSongIndex].src} />

      
      <div className="song-list">
        {songs.map((song, index) => (
          <div
            key={index}
            className={`song ${
              index === currentSongIndex ? "active" : ""
            }`}
            onClick={() => setCurrentSongIndex(index)}
          >
            {song.title}
          </div>
        ))}
      </div>

     
      <div className="progress">
        <span>{formatTime(currentTime)}</span>

        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleSeek}
        />

        <span>{formatTime(duration)}</span>
      </div>

      <button onClick={togglePlay}>
        {isPlaying ? "Pause ⏸" : "Play ▶"}
      </button>
    </div>
  );
}
