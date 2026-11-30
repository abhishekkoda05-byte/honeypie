import { useEffect, useState } from "react";
import heroImage from "./assets/pie.webp";

const heroImages = [
  
  "https://cdn.i-scmp.com/sites/default/files/styles/1020x680/public/d8/images/canvas/2026/08/13/a8acc142-e64c-4eab-93e8-effe23f0882f_2769dc56.jpg?itok=usoIpDcK&v=1786595451",
  "https://i.pinimg.com/originals/35/18/b3/3518b3a66fd8d74e5ab8a6cf67dfa7be.jpg",
  "https://i.pinimg.com/originals/27/a2/9d/27a29dfca58404bb5524e4a441bbc33f.jpg",
  "https://i.pinimg.com/originals/a1/de/2d/a1de2d482b00084236ab547a200ed4e2.jpg",
  "https://i.pinimg.com/originals/b0/62/18/b062185e04a4643fe623048c7a0d4d6a.jpg",
];

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % heroImages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <img
      src={heroImages[currentIndex]}
      alt="Pre-loved fashion"
      onError={() => setCurrentIndex(0)}
    />
  );
}

export default Hero;
