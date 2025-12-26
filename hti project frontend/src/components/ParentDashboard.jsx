import React, { useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Bell, Activity, Users, MapPin, X } from "lucide-react";
import "./Dashboard.css";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

// ✅ Fix default Leaflet marker icons (they break in React by default)
let DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState(null);
  const [showAlerts, setShowAlerts] = useState(false);
  const overlayRef = useRef();

  const children = [
    {
      id: 1,
      name: "Aarav Sharma",
      age: 8,
      lastSeen: "2 mins ago",
      device: "HTI-2025A",
      status: "Active",
      location: [12.9716, 77.5946],
    },
    {
      id: 2,
      name: "Isha Patel",
      age: 10,
      lastSeen: "10 mins ago",
      device: "HTI-2025B",
      status: "Inactive",
      location: [12.972, 77.6],
    },
  ];

  const hazards = [
    { id: 1, type: "Electric Pole", location: [12.9705, 77.595] },
    { id: 2, type: "Solar Fence", location: [12.973, 77.593] },
  ];

  const alerts = [
    {
      id: 1,
      type: "Danger Zone",
      child: "Aarav Sharma",
      message: "Entered restricted area near solar fence",
      time: "2 mins ago",
    },
    {
      id: 2,
      type: "Low Battery",
      child: "Isha Patel",
      message: "Device battery below 20%",
      time: "10 mins ago",
    },
  ];

  const stats = [
    { title: "Total Children", value: children.length, icon: <Users /> },
    { title: "Active Devices", value: 1, icon: <Activity /> },
    { title: "Alerts This Week", value: alerts.length, icon: <Bell /> },
    { title: "Safe Zone %", value: "92%", icon: <MapPin /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // ✅ Close popup when clicking outside map
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) setSelectedChild(null);
  };

  return (
    <div className="admin-page">
      {/* HEADER */}
      <header className="admin-header">
        <div className="header-left">
          <Shield size={26} />
          <h1>SafeTrack Parent Dashboard</h1>
        </div>
        <div className="header-right">
          <button className="btn btn-alert" onClick={() => setShowAlerts(true)}>
            <Bell size={18} /> View Alerts
          </button>
          <button className="btn btn-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* STATS */}
      <section className="stats-section">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="stat-icon">{item.icon}</div>
            <p className="stat-title">{item.title}</p>
            <p className="stat-value">{item.value}</p>
          </motion.div>
        ))}
      </section>

      {/* CHILD TABLE */}
      <section className="table-section">
        <div className="table-header">
          <h2>My Children</h2>
          <p>{children.length} records</p>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Device</th>
                <th>Status</th>
                <th>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {children.map((child) => (
                <tr
                  key={child.id}
                  onClick={() => setSelectedChild(child)}
                  className="clickable-row"
                >
                  <td>{child.name}</td>
                  <td>{child.age}</td>
                  <td>{child.device}</td>
                  <td className={child.status === "Active" ? "ok" : "alert-none"}>
                    {child.status}
                  </td>
                  <td>{child.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* MAP POPUP */}
      <AnimatePresence>
        {selectedChild && (
          <motion.div
            ref={overlayRef}
            onClick={handleOverlayClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex flex-col items-center pt-20"
          >
            <div className="relative bg-white p-4 rounded-t-2xl shadow-lg w-[90%] max-w-5xl">
              <button
                onClick={() => setSelectedChild(null)}
                className="absolute top-3 right-4 bg-gray-100 hover:bg-gray-200 rounded-full p-2 shadow-md transition"
              >
                <X className="h-5 w-5 text-gray-600" />
              </button>
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedChild.name}
              </h2>
              <p className="text-gray-600 text-sm">
                Age: {selectedChild.age} | Device: {selectedChild.device} | Last
                Seen: {selectedChild.lastSeen}
              </p>
            </div>

            <div
              className="flex-1 w-[90%] max-w-5xl mb-10 rounded-2xl overflow-hidden shadow-xl border border-gray-300"
              style={{ zIndex: 9999, pointerEvents: "auto", cursor: "grab" }}
            >
              <MapContainer
                center={selectedChild.location}
                zoom={16}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={selectedChild.location}>
                  <Popup>{selectedChild.name}</Popup>
                </Marker>
                {hazards.map((hz) => (
                  <Marker key={hz.id} position={hz.location}>
                    <Popup>{hz.type}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ALERTS FLOATING BOX */}
      <AnimatePresence>
        {showAlerts && (
          <motion.div
            className="floating-alerts"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="floating-header">
              <h3>
                <Bell size={16} /> Recent Alerts
              </h3>
              <button className="close-btn" onClick={() => setShowAlerts(false)}>
                <X size={18} />
              </button>
            </div>

            <div className="floating-list">
              {alerts.map((a) => (
                <motion.div
                  key={a.id}
                  className="floating-alert-item"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: a.id * 0.1 }}
                >
                  <p className="alert-type">{a.type}</p>
                  <p>{a.message}</p>
                  <small>
                    👦 {a.child} • {a.time}
                  </small>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
