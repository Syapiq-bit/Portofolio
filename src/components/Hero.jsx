import BlurText from "./Blurtext";
import AnimatedContent from "./AnimatedContent";
import pict from "../assets/penanggungan.jpg";

const Hero = () => {
  const handleAnimationComplete = () => {
    console.log("Animation completed!");
  };

  return (
    <div className="hero-content flex items-start gap-10 mt-20">
      <AnimatedContent
  distance={150}
  direction="horizontal"
  reverse={false}
  duration={1.2}
  ease="bounce.out"
  initialOpacity={0.2}
  animateOpacity
  scale={1.1}
  threshold={0.2}
  delay={0.3}
>
  <div> <img src={pict} alt="Syafiq.jpg"
      className="w-[300px] h-[300px] object-cover rounded-lg shadow-lg" />
      </div>
</AnimatedContent>
      <div className="max-w-md mt-5">
        <BlurText
  text="Hello Everyone!"
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-3xl  font-bold"
/>
        <BlurText
  text="My Name Is Syafiq Labib"
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-3xl mb-8 font-bold"
/>
        <BlurText
  text="Saya adalah 
  seorang pelajar SMKN 1 
  Purwosari yang memiliki
  semangat tinggi dalam
  belajar dan berusaha 
  selalu memberikan yang 
  terbaik dalam setiap langkah saya.
  Dengan kegemaran saya bermain gitar, 
  saya tidak hanya mengasah kemampuan
  akademis, tetapi juga mengembangkan 
  kreativitas di bidang seni."
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-1xl mb-8 font-bold "
/>
      </div>
    </div>
  );
};

export default Hero;
