import { useState, useEffect } from "react";
import api from "../api";
import DestinationCard from "../components/DestinationCard";
import "./LandingPage.css";

function LandingPage() {
  const [searchText, setSearchText] = useState("");
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const { data } = await api.get("/trips", {
          params: { keywords: searchText },
        });
        setTrips(data.data);
      } catch (error) {
        console.error(error);
        setTrips([]);
      }
    };

    const timeoutId = setTimeout(fetchTrips, 300);
    return () => clearTimeout(timeoutId);
  }, [searchText]);

  const handleTagClick = (tag) => {
    setSearchText(tag);
  };

  return (
    <div className="landing-page">
      <header className="landing-page__header">
        <h1 className="landing-page__title">เที่ยวไหนดี</h1>

        <label className="landing-page__search-label" htmlFor="search">
          ค้นหาที่เที่ยว
        </label>
        <input
          id="search"
          className="landing-page__search-input"
          type="text"
          placeholder="หาที่เที่ยวแล้วไปกัน ..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </header>

      <section className="landing-page__list">
        {trips.map((trip) => (
          <DestinationCard
            key={trip.eid}
            trip={trip}
            onTagClick={handleTagClick}
          />
        ))}
      </section>
    </div>
  );
}

export default LandingPage;
