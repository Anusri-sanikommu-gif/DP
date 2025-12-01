import React, { useState, useEffect } from "react";

function RequestItems() {
  const [form, setForm] = useState({
    item: "",
    quantity: "",
    reason: "",
    address: "",
    pincode: "",
    city: "",
    state: ""
  });

  const [requests, setRequests] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const allRequests = JSON.parse(localStorage.getItem("requests")) || [];
    const userEmail = localStorage.getItem("loggedInUser");

    const filtered = allRequests.filter((r) => r.email === userEmail);
    setRequests(filtered);
  }, []);

  const fetchLocation = async (pin) => {
    if (pin.length !== 6) return;
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();
      if (data[0].Status === "Success") {
        const info = data[0].PostOffice[0];
        setForm((prev) => ({
          ...prev,
          city: info.District,
          state: info.State
        }));
      } else {
        alert("Invalid Pincode");
      }
    } catch (e) {
      console.log("Error fetching location");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "pincode") fetchLocation(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.item || !form.quantity || !form.reason || !form.address || !form.pincode) {
      alert("All fields are required, including address & pincode!");
      return;
    }

    const userEmail = localStorage.getItem("loggedInUser");
    let allRequests = JSON.parse(localStorage.getItem("requests")) || [];

    if (editIndex !== null) {
      const globalIndex = allRequests.findIndex(
        (r) =>
          r.email === userEmail &&
          r.item === requests[editIndex].item &&
          r.address === requests[editIndex].address
      );

      allRequests[globalIndex] = { ...form, email: userEmail };
      setEditIndex(null);
    } else {
      allRequests.push({ ...form, email: userEmail });
    }

    localStorage.setItem("requests", JSON.stringify(allRequests));

    const filtered = allRequests.filter((r) => r.email === userEmail);
    setRequests(filtered);

    // Reset
    setForm({
      item: "",
      quantity: "",
      reason: "",
      address: "",
      pincode: "",
      city: "",
      state: ""
    });
  };

  const handleDelete = (index) => {
    const userEmail = localStorage.getItem("loggedInUser");
    let allRequests = JSON.parse(localStorage.getItem("requests")) || [];

    const filteredAll = allRequests.filter(
      (r) =>
        !(
          r.email === userEmail &&
          r.item === requests[index].item &&
          r.address === requests[index].address
        )
    );

    localStorage.setItem("requests", JSON.stringify(filteredAll));

    const filteredUser = filteredAll.filter((r) => r.email === userEmail);
    setRequests(filteredUser);
  };

  return (
    <div className="container mt-4">
      <h2>Request Items</h2>

      <div className="card p-3 mt-3 shadow">
        <form onSubmit={handleSubmit}>
          
          <div className="mb-2">
            <label>Item Name:</label>
            <input
              type="text"
              name="item"
              className="form-control"
              value={form.item}
              onChange={handleChange}
            />
          </div>

          <div className="mb-2">
            <label>Quantity:</label>
            <input
              type="text"
              name="quantity"
              className="form-control"
              placeholder="Example: 2 kg, 5 packets"
              value={form.quantity}
              onChange={handleChange}
            />
          </div>

          <div className="mb-2">
            <label>Reason:</label>
            <textarea
              name="reason"
              className="form-control"
              value={form.reason}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="mb-2">
            <label>Address:</label>
            <input
              type="text"
              name="address"
              className="form-control"
              placeholder="House No, Street, Area"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <div className="mb-2">
            <label>Pincode:</label>
            <input
              type="text"
              name="pincode"
              className="form-control"
              value={form.pincode}
              onChange={handleChange}
            />
          </div>

          <div className="mb-2">
            <label>City:</label>
            <input
              type="text"
              name="city"
              className="form-control"
              value={form.city}
              readOnly
            />
          </div>

          <div className="mb-2">
            <label>State:</label>
            <input
              type="text"
              name="state"
              className="form-control"
              value={form.state}
              readOnly
            />
          </div>

          <button className="btn btn-primary w-100 mt-2">
            {editIndex !== null ? "Update Request" : "Submit Request"}
          </button>
        </form>
      </div>

      <h3 className="mt-4">Your Requests</h3>

      {requests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        <table className="table table-bordered mt-3">
          <thead className="table-dark">
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Reason</th>
              <th>Address</th>
              <th>Pincode</th>
              <th>City</th>
              <th>State</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((req, index) => (
              <tr key={index}>
                <td>{req.item}</td>
                <td>{req.quantity}</td>
                <td>{req.reason}</td>
                <td>{req.address}</td>
                <td>{req.pincode}</td>
                <td>{req.city}</td>
                <td>{req.state}</td>
                <td>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(index)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default RequestItems;
