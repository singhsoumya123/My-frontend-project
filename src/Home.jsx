import React from 'react';
import './assets/styleX.css';
import travelVideo from './assets/14277276_1920_1080_30fps.mp4';
import logo from './assets/logo.png';
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLogin = (page) => {
    navigate(page);
  };

  return (
    <div className="legacy-layout">
      <header id="home">
        <div className="legacy-navbar">
          <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={logo} height="40px" alt="Logo" />
            <p className="brandname">The Travel Diary</p>
          </div>
          <ul>
            <li><a onClick={() => handleLogin("/about")}>About Us</a></li>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#footer">Contact Us</a></li>
            {/* <button onClick={() => handleLogin("/SignupNoLogin")}>Sign up</button> */}
            <button onClick={() => handleLogin("/Login")}>Login</button>
          </ul>
        </div>

        
        <h1 style={{ color: 'rgb(48, 46, 48)', paddingTop: '20px', fontFamily: 'cursive' }}>
          PLAN YOUR TRIP!
        </h1>
        <p style={{ color: 'rgb(102, 98, 98)' }}>
          Plan your perfect trip across India's most beautiful destinations
        </p>
      </header>

      <section className="videos">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="bg-video"
          style={{ width: '100%' }}
        >
          <source src={travelVideo} type="video/mp4" />
        </video>
      </section>

      <div style={{ height: '20px' }}></div>

      <section id="destinations">
        <h2 style={{ fontSize: 'xx-large' }}>Explore Your Destinations</h2>
        <div className="destinations">
          {[
            {
              title: "Agra",
              img: "https://plus.unsplash.com/premium_photo-1697729441569-f706fdd1f71c?w=600",
              desc: "Home to the iconic Taj Mahal, a symbol of love and architectural brilliance.",
            },
            {
              title: "Jaipur",
              img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600",
              desc: "The Pink City, known for its royal palaces, forts, and rich heritage.",
            },
            {
              title: "Goa",
              img: "https://plus.unsplash.com/premium_photo-1697729701846-e34563b06d47?w=600",
              desc: "Famous for its beaches, nightlife, and Portuguese heritage.",
            },
            {
              title: "Kerala",
              img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600",
              desc: "God's Own Country, with serene backwaters, beaches, and lush greenery.",
            },
            {
              title: "Delhi",
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO96aW9CvPCHseGn8Rw4GPdyVPkEu1AUYofA&s",
              desc: "The capital of India, known for its heritage monuments like Red Fort, Qutub Minar, and India Gate.",
            },
            {
              title: "Mumbai",
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Nw8cE5MzKZYOKgqM_UEHTf82XZhio_4WgA&s",
              desc: "The City of Dreams, famous for the Gateway of India, Marine Drive, and Bollywood culture.",
            },
            {
              title: "Udaipur",
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbbrgWbgG7TVjwY_V5KoyUn7T1D0GrZZBcvw&s",
              desc: "The City of Lakes, featuring palaces, temples, and romantic boat rides.",
            },
            {
              title: "Leh-Ladakh",
              img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQaUNBwUszbYsXDTNuDGfuRgGyg3IIL7nP7g&s",
              desc: "Adventure paradise with Pangong Lake, Nubra Valley, and high-altitude monasteries.",
            },
          ].map((dest) => (
            <div className="card" key={dest.title} onClick={() => console.log(dest.title)}>
              <img src={dest.img} alt={dest.title} />
              <h3>{dest.title}</h3>
              <p>{dest.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="destination-details" style={{ display: 'none' }}>
        <h2 id="dest-title"></h2>
        <div id="dest-content"></div>
      </section>

      <footer id="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="Aboutus.html">About Us</a></li>
              <li><a href="#destinations">Destinations</a></li>
              <li><a href="#plan">Budget</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Popular Destinations</h3>
            <ul>
              {["Agra", "Jaipur", "Goa", "Kerala", "Delhi", "Mumbai", "Kolkata", "Chennai", "Udaipur", "Leh-Ladakh", "Andaman"].map(city => (
                <li key={city}><a href="#destinations">{city}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact Us</h3>
            <p>Email: info@travelntourism.com</p>
            <p>Phone: +91 98765 43210</p>
            <div className="social-icons">
              <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" /></a>
              <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" /></a>
              <a href="#"><img src="https://cdn-icons-png.flaticon.com/512/733/733614.png" alt="Instagram" /></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Travel & Tourism. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
