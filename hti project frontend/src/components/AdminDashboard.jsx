import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Shield,
  Activity,
  Bell,
  Cpu,
  Download,
  X,
  LogOut,
  Plus,
  UserPlus,
  Eye,
  Trash2,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  getParents,
  createParent,
  addChild,
  getChildrenByParent,
} from "../services/api";
import axios from "axios";
import { clearAuth } from "../services/auth";
import "./Dashboard.css";

export default function AdminDashboard() {
  const [parents, setParents] = useState([]);
  const [children, setChildren] = useState([]);
  const [selectedParent, setSelectedParent] = useState(null);
  const [showParentModal, setShowParentModal] = useState(false);
  const [showChildModal, setShowChildModal] = useState(false);
  const [showChildrenPopup, setShowChildrenPopup] = useState(false);
  const [parentData, setParentData] = useState({
    name: "",
    email: "",
    address: "",
    extraDetails: "",
  });
  const [childData, setChildData] = useState({
    name: "",
    age: "",
  });
  const overlayRef = useRef();

  useEffect(() => {
    loadParents();
  }, []);

  const loadParents = async () => {
    try {
      const res = await getParents();
      setParents(res.data);
    } catch (err) {
      console.error("Error loading parents:", err);
    }
  };

  const loadChildren = async (parentId) => {
    try {
      const res = await getChildrenByParent(parentId);
      setChildren(res.data);
    } catch (err) {
      console.error("Error loading children:", err);
    }
  };

  const handleAddParent = async (e) => {
    e.preventDefault();
    await createParent(parentData);
    setParentData({ name: "", email: "", address: "", extraDetails: "" });
    setShowParentModal(false);
    loadParents();
  };

  const handleAddChild = async (e) => {
    e.preventDefault();
    if (!selectedParent) {
      alert("Select a parent first!");
      return;
    }

    const deviceId = `D${1000 + (children.length + 1)}`;
    const lastSeen = new Date().toLocaleString("en-GB");
    const alert = Math.random() < 0.3 ? "Near solar fence" : "—";

    await addChild(selectedParent.id, {
      ...childData,
      deviceId,
      lastSeen,
      alert,
    });

    setChildData({ name: "", age: "" });
    setShowChildModal(false);
    loadChildren(selectedParent.id);
  };

  const handleViewChildren = async (parent) => {
    setSelectedParent(parent);
    await loadChildren(parent.id);
    setShowChildrenPopup(true);
  };

  const handleDeleteParent = async (parentId) => {
    if (!window.confirm("Are you sure you want to delete this parent?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/parents/${parentId}`);
      loadParents();
    } catch (err) {
      console.error("Error deleting parent:", err);
      alert("Failed to delete parent.");
    }
  };

  const handleLogout = () => {
    clearAuth();
    window.location.href = "/login";
  };

  const handleExportCSV = () => {
    const csvRows = [
      ["Parent ID", "Parent Name", "Email", "Address", "Extra Details"],
      ...parents.map((p) => [
        p.id,
        p.name,
        p.email,
        p.address || "",
        p.extraDetails || "",
      ]),
    ];
    const csvString = csvRows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "parents_data.csv";
    link.click();
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      setShowChildrenPopup(false);
    }
  };

  return (
    <div className="admin-page">
      {/* HEADER */}
      <header className="admin-header">
        <div className="header-left">
          <Shield size={26} />
          <h1>SafeTrack Admin Dashboard</h1>
        </div>
        <div className="header-right">
          <Button
            onClick={handleExportCSV}
            className="btn btn-export flex gap-2"
          >
            <Download size={16} /> Export CSV
          </Button>
          <Button onClick={handleLogout} className="btn btn-logout flex gap-2">
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </header>

      {/* STATS */}
      <section className="stats-section">
        {[
          { title: "Total Parents", value: parents.length, icon: <Users /> },
          { title: "Total Children", value: children.length, icon: <Activity /> },
          { title: "Devices Online", value: "48", icon: <Cpu /> },
          { title: "Active Alerts", value: "2", icon: <Bell /> },
        ].map((item, i) => (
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

      {/* CONTROLS */}
      <div className="control-bar">
        <Button
          onClick={() => setShowParentModal(true)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <UserPlus size={16} className="mr-2" /> Add Parent
        </Button>
        <p className="text-gray-500">{parents.length} total parent records</p>
      </div>

      {/* TABLE */}
      <section className="table-section">
        <h2>Parent Records</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Parent ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Extra Details</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {parents.map((parent) => (
                <tr key={parent.id}>
                  <td>{parent.id}</td>
                  <td>{parent.name}</td>
                  <td>{parent.email}</td>
                  <td>{parent.address || "—"}</td>
                  <td>{parent.extraDetails || "—"}</td>
                  <td>
                    <div className="flex gap-2 justify-center">
                      <Button
                        onClick={() => {
                          setSelectedParent(parent);
                          setShowChildModal(true);
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white"
                      >
                        <Plus size={14} className="mr-1" /> Add Child
                      </Button>
                      <Button
                        onClick={() => handleViewChildren(parent)}
                        className="bg-blue-500 hover:bg-blue-600 text-white"
                      >
                        <Eye size={14} className="mr-1" /> View Children
                      </Button>
                      <Button
                        onClick={() => handleDeleteParent(parent.id)}
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        <Trash2 size={14} className="mr-1" /> Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {parents.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-400">
                    No parent records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Parent Modal */}
      <AnimatePresence>
        {showParentModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl p-6 w-96 shadow-lg"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <h2 className="text-xl font-semibold mb-4 text-blue-700">
                Add Parent
              </h2>
              <form onSubmit={handleAddParent} className="space-y-3">
                <Input
                  placeholder="Parent Name"
                  value={parentData.name}
                  onChange={(e) =>
                    setParentData({ ...parentData, name: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Email"
                  type="email"
                  value={parentData.email}
                  onChange={(e) =>
                    setParentData({ ...parentData, email: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Address"
                  value={parentData.address}
                  onChange={(e) =>
                    setParentData({ ...parentData, address: e.target.value })
                  }
                />
                <Input
                  placeholder="Extra Details"
                  value={parentData.extraDetails}
                  onChange={(e) =>
                    setParentData({
                      ...parentData,
                      extraDetails: e.target.value,
                    })
                  }
                />
                <div className="flex justify-end gap-3">
                  <Button
                    type="button"
                    onClick={() => setShowParentModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Add
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Child Modal */}
      <AnimatePresence>
        {showChildModal && selectedParent && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-xl p-6 w-96 shadow-lg"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <h2 className="text-xl font-semibold mb-4 text-green-700">
                Add Child for {selectedParent.name}
              </h2>
              <form onSubmit={handleAddChild} className="space-y-3">
                <Input
                  placeholder="Child Name"
                  value={childData.name}
                  onChange={(e) =>
                    setChildData({ ...childData, name: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Age"
                  type="number"
                  value={childData.age}
                  onChange={(e) =>
                    setChildData({ ...childData, age: e.target.value })
                  }
                  required
                />
                <div className="flex justify-end gap-3">
                  <Button
                    type="button"
                    onClick={() => setShowChildModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Add
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Children Popup */}
      <AnimatePresence>
        {showChildrenPopup && selectedParent && (
          <motion.div
            ref={overlayRef}
            onClick={handleOverlayClick}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 w-full max-w-4xl shadow-xl relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button
                onClick={() => setShowChildrenPopup(false)}
                className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 p-2 rounded-full"
              >
                <X size={18} />
              </button>

              <h2 className="text-2xl font-semibold mb-4 text-blue-700 flex items-center gap-2">
                Children of {selectedParent.name}
              </h2>

              {children.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  No children found for this parent.
                </p>
              ) : (
                <table className="w-full mt-2 border-collapse">
                  <thead>
                    <tr className="bg-blue-50 text-gray-700">
                      <th className="p-2 text-left">ID</th>
                      <th className="p-2 text-left">Name</th>
                      <th className="p-2 text-left">Age</th>
                      <th className="p-2 text-left">Device</th>
                      <th className="p-2 text-left">Last Seen</th>
                      <th className="p-2 text-left">Alert</th>
                    </tr>
                  </thead>
                  <tbody>
                    {children.map((c) => (
                      <tr
                        key={c.id}
                        className="border-b hover:bg-blue-50 transition-all"
                      >
                        <td className="p-2">{c.id}</td>
                        <td className="p-2">{c.name}</td>
                        <td className="p-2">{c.age}</td>
                        <td className="p-2">{c.deviceId}</td>
                        <td className="p-2">{c.lastSeen}</td>
                        <td
                          className={`p-2 font-semibold ${
                            c.alert !== "—" ? "text-red-600" : "text-gray-400"
                          }`}
                        >
                          {c.alert}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
