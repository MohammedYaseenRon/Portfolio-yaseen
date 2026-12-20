import { ArrowUpRight } from "lucide-react";

export default function Achievements() {
  return (
    <>
      <h2 id="achievements">Hackathons</h2>
      <div className="history">
        <article>
          <small>3rd place out of 60+ teams</small>
          <h3><a href="https://github.com/Sumeet-2023/CityFix">GNEC Global Hackathon <ArrowUpRight size={21}/></a></h3>
          <p>Our team built CityFix to help residents report and track local issues as part of the UN’s Sustainable Cities and Communities goal.</p>
        </article>
        <article>
          <small>Top 17 out of 100 teams</small>
          <h3>AI for Good Hackathon</h3>
          <p>We worked with an NGO to understand what people with thalassemia needed and built a voice and text assistant with Google’s Agent Development Kit.</p>
        </article>
      </div>
    </>
  );
}
