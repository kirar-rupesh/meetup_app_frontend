import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

// Helper to format date in IST
function formatISTDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [filterType, setFilterType] = useState("Both");
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://meetup-app-backend-khaki.vercel.app/events")
      // axios.get("http://localhost:8000/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Separate search function
  // export 
  const searchEvents = events.filter((event) => {
    const q = search.trim().toLowerCase();
    return (
      q !== "" &&
      (event.title.toLowerCase().includes(q) ||
        (event.tags && event.tags.some((tag) => tag.toLowerCase().includes(q))))
    );
  });

  // Filter events according to dropdown
  const filteredEvents = events.filter((event) =>
    filterType === "Both" ? true : event.type === filterType
  );

  // Choose what to display (only one filter is ever active at a time)
  const renderEvents = search ? searchEvents : filteredEvents;

  return (
    <div style={{ padding: "28px 0 0 24px", fontFamily: "sans-serif" }}>

      <div style={{ display: "flex",  justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
        <img
          src="https://img.freepik.com/free-vector/logo-template-background_1390-55.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Logo"
          style={{
            width: "155px",
            height: "55px",
            objectFit: "contain",
            borderRadius: "13px",
          }}
        />
        {/* Independent Search Field */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title and tags....."
          style={{
            fontSize: "1.08rem",
            borderRadius: "9px",
            padding: "12px 18px",
            border: "1px solid #c0c0c0",
            boxShadow: "0 2px 10px #eee",
            background: "#fcfcfc",
            minWidth: "200px",
            marginRight: "6px",
          }}
        />
      </div>
      <br /> 
      <hr /> 

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>Meetup Events</h1>

        {/* Dropdown filter */}
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          style={{
            fontSize: "1.08rem",
            borderRadius: "8px",
            padding: "12px 18px",
            border: "1px solid #c0c0c0",
            boxShadow: "0 2px 10px #eee",
            background: "#fcfcfc",
            marginRight: "38px",
            fontWeight: "500",
          }}
        >
          <option value="Both">Select Event Type</option>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
        {renderEvents.length === 0 ? (
          <div style={{ margin: "32px", color: "#666" }}>No events found.</div>
        ) : (
          renderEvents.map((event) => (
            <div
              key={event._id || event.id}
              style={{
                width: "240px",
                borderRadius: "12px",
                background: "#fff",
                boxShadow: "0 4px 20px #eee",
                padding: "10px 0",
                marginBottom: "32px",
                position: "relative",
              }}
            >
              <div style={{ position: "relative" }}>
                <img
                  src={event.image}
                  alt={event.title}
                  style={{
                    width: "92%",
                    height: "190px",
                    objectFit: "cover",
                    borderRadius: "9px",
                    margin: "0 4%",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "17px",
                    left: "22px",
                    background: "#fff",
                    color: "#222",
                    borderRadius: "7px",
                    padding: "2px 15px",
                    fontSize: "17px",
                    fontWeight: "500",
                    boxShadow: "0 2px 8px #eee",
                  }}
                >
                  {event.type === "Offline" ? "Offline Event" : "Online Event"}
                </div>
              </div>
              <div
                style={{
                  margin: "0px 0 5px 21px",
                  color: "#666",
                  fontSize: "10px",
                  fontWeight: "500",
                }}
              >
                {formatISTDate(event.date)}
              </div>
              <button
                style={{
                  margin: "0px 0 6px 21px",
                  fontWeight: "700",
                  fontSize: "20px",
                  background: "none",
                  border: "none",
                  color: "#262626",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <Link
                  to={`/events/${event._id || event.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {event.title}
                </Link>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EventList;

// import React, { useEffect, useState } from "react";
// import axios from "axios";

// // Helper for pretty date (IST)
// function formatISTDate(isoString) {
//   const d = new Date(isoString);
//   return d.toLocaleString("en-IN", {
//     timeZone: "Asia/Kolkata",
//     weekday: "short",
//     year: "numeric",
//     month: "short",
//     day: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     second: "2-digit"
//   });
// }

// // Main Component
// const EventList = () => {
//   const [events, setEvents] = useState([]);
//   const [expandId, setExpandId] = useState(null);

//   useEffect(() => {
//     axios.get("http://localhost:8000/events")
//       .then(res => setEvents(res.data))
//       .catch(() => setEvents([]));
//   }, []);

//   return (
//     <div style={{ padding: "28px 0 0 24px", fontFamily: "sans-serif" }}>
//       <h1 style={{ fontSize: "3rem", fontWeight: "bold" }}>Meetup Events</h1>
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "30px" }}>
//         {events.map(event => (
//           <div key={event._id || event.id} style={{
//               width: "340px", borderRadius: "12px", background: "#fff",
//               boxShadow: "0 4px 20px #eee", padding: "13px 0", marginBottom: "32px", position: "relative"
//             }}>
//             <div style={{ position: "relative" }}>
//               <img src={event.image} alt={event.title}
//                    style={{ width: "92%", height: "190px", objectFit: "cover", borderRadius: "9px", margin: "0 4%" }}/>
//               <div style={{
//                 position: "absolute", top: "17px", left: "22px", background: "#fff",
//                 color: "#222", borderRadius: "7px", padding: "2px 15px", fontSize: "17px",
//                 fontWeight: "500", boxShadow: "0 2px 8px #eee"
//               }}>
//                 {event.type === "Offline" ? "Offline Event" : "Online Event"}
//               </div>
//             </div>
//             <div style={{ margin: "20px 0 5px 21px", fontSize: "16px", color: "#666", fontWeight: "500" }}>
//               {formatISTDate(event.date)}
//             </div>
//             <button
//               style={{
//                 background: "none", border: "none", color: "#222", fontSize: "1.4rem",
//                 fontWeight: "bold", margin: "0 0 6px 21px", cursor: "pointer", textAlign: "left"
//               }}
//               onClick={() =>
//                 setExpandId(expandId === event._id ? null : event._id)
//               }
//             >
//               {event.title}
//             </button>
//             {/* Expanded details when title clicked */}
//             {expandId === event._id &&
//               <div style={{ marginLeft: "21px", marginBottom: "15px" }}>
//                 <div><b>Venue:</b> {event.venue || (event.type === "Online" ? "Online" : "")}</div>
//                 <div><b>Address:</b> {event.address}</div>
//                 <div><b>Price:</b> ₹{event.price}</div>
//                 <div><b>Tags:</b>{" "}
//                   {event.tags && event.tags.map((tag, i) =>
//                     <span
//                       key={i}
//                       style={{
//                         background: "#febfc0",
//                         color: "#832d2d",
//                         borderRadius: "5px",
//                         padding: "3px 10px",
//                         marginRight: "7px",
//                         fontSize: "14px",
//                         fontWeight: "500"
//                       }}>{tag}</span>
//                   )}
//                 </div>
//                 <div><b>Description:</b> {event.description}</div>
//                 <div style={{ marginTop: "8px" }}>
//                   <b>Speakers:</b>
//                   <ul>
//                     {event.speakers && event.speakers.map((s, idx) =>
//                       <li key={idx}>{s.name} <span style={{ fontSize: 13, color: "#666" }}>{s.title && `- ${s.title}`}</span></li>
//                     )}
//                   </ul>
//                 </div>
//                 <div><b>Host:</b> {event.host}</div>
//                 <div><b>Dress Code:</b> {event.dressCode}</div>
//                 <div><b>Age Restriction:</b> {event.ageRestriction}</div>
//               </div>
//             }
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default EventList;
