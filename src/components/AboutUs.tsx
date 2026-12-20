import Image from "next/image";
import Skills from "./Skills";
import Achievements from "./Achievements";

export default function AboutUs() {
  return (
    <section className="wrap block split" id="about">
      <h2>About me</h2>
      <div className="bio">
        <Image src="/photos.jpg" width={118} height={118} alt="Yaseen Ron"/>
        <p>I’m Mohammed Yaseen Ron, a developer based in India. I like working on the parts of a product that connect people in real time, from live coding assessments to shared neighborhood maps. Hackathons are where I try out new ideas with a team.</p>
      </div>
      <Skills/>
      <Achievements/>
    </section>
  );
}
