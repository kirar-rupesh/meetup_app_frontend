import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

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

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // axios.get(`http://localhost:8000/events/${id}`)
    axios
    .get(`https://meetup-app-backend-khaki.vercel.app/events`)
      // .get(`http://localhost:8000/events`)
      .then((res) => {
        const found = res.data.find((e) => (e._id || e.id) === id);
        setEvent(found);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading event details...</div>;
  if (!event) return <p>Loading event details...</p>;

  return (
     <> 
    <div
    style={{
      display: "flex",
      justifyContent: 'space-evenly',
      gap : 100,
      padding: 30,
      fontFamily: "sans-serif",
    }}
    className=".col-md"
    >
      
      {/* <Link to="/" style={{ marginBottom: 24, display: "inline-block" }}>← Back to Events</Link> */}
      

      <div>
        <h1>{event.title}</h1>
        <div>
          {" "}
          Hosted By: <br />
          <strong> {event.host} </strong>{" "}
        </div>{" "}
        <br />
        <img
          src={event.image}
          alt={event.title}
          style={{ width: "100%", maxWidth: 280, borderRadius: 10 }}
        />
        <div style={{ marginTop: 20 }}>
          <strong>Details:</strong> <br /> <br /> {event.description}
        </div>
        <h3>Additional Information: </h3>
        <div>
          <strong>Dress Code:</strong> {event.dressCode}
        </div> <br />
        <div>
          <strong>Age Restrictions:</strong> {event.ageRestriction}
        </div>{" "}
        <br /> <br />
        <div>
          <strong>Event Tags:</strong> <br /> <br />
          {event.tags &&
            event.tags.map((tag, i) => (
              <span
                key={i}
                style={{
                  background: "#fa7376ff",
                  color: "#ffffffff",
                  borderRadius: 5,
                  padding: "3px 10px",
                  marginRight: 7,
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
        </div>{" "}
        <br />
      </div>

      <div style={{ marginRight: 40 }}>
        <div
          style={{
            backgroundColor: "#e6e3e3ff",
            padding: 20,
            borderRadius: 10,
            // marginLeft: 40,
            minWidth: 300,
          }}
        >
          <p style={{ marginTop: 8, marginRight: 40 }}>
            <small>
              {" "}
              {formatISTDate(event.date)} to <br />{" "}
              {formatISTDate(event.endDate)}{" "}
            </small>
          </p>
          <small>
            <div style={{ width: 40, height: 20, display: "inline-block" }}>
              <img
                src="https://img.icons8.com/?size=100&id=85049&format=png&color=000000"
                width="20px"
                alt="location"
              />
            </div>
            <div>
              {" "}
              {event.venue || (event.type === "Online" ? "Online" : "")}
            </div>
            <div> {event.address} </div>
          {" "}
          <br />
          <div> ₹ {event.price}</div> </small> <br />
        </div> <br /> <br />

        <div >
          <strong>Speakers: ({event.speakers ? event.speakers.length : 0})</strong>
          <br />  <br />
          <small> 
           <div
           className="d-flex justify-content-evenly"
          style={{
            // display: "flex",
            // gap: "2px",
            // marginTop: "18px",
            // // marginRight: 4,
            // flexWrap: "nowrap",
            textAlign:"center",
            backgroundColor: "#b3ababff",
            padding: 1,
            borderColor:  "#2765f5" ,
            borderRadius: 10,
            // marginLeft: 40,
            width: 150
          }}
        >                   
            {event.speakers &&
              event.speakers.map((s, idx) => (
                <div key={idx} 
                // className="col"
                 style={ {
                  // background: "#fff",
                  // boxShadow: "0 2px 12px #ddd",
                  // borderRadius: "18px",
                  // width: "210px",
                  // padding: "22px 10px 18px 10px",
                  // display: "flex",
                  // flexDirection: "column",
                  // alignItems: "center",
          }}>
                  <img 
                  src={s.photo } 
                  style={{ width: 45, height: 30, borderRadius: "100%"}}
                  alt="..." /> <br /> 
                  {s.name} <br /> {s.title  &&  `${s.title}`
                  } <br />
                </div>
              ))}    
              
                
        </div> 
        </small>
        </div> <br />

        <div  style={{ textAlign:"center"}}>          
        <span style={{ 
          background: "#fa7376ff", 
          color: "#ffffffff", 
          borderRadius:5, 
          padding: "3px 40px", 
          marginRight: 7,
          fontSize: 14,
          fontWeight: 500,}}>RSVP</span>
        </div>

      </div>
    </div>
     </>
  );
};

export default EventDetails;
