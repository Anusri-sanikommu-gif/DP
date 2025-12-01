import React, { useEffect, useState } from "react";

function DonationHistory() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const allDonations = JSON.parse(localStorage.getItem("donations")) || [];
    const userEmail = localStorage.getItem("loggedInUser");

    // Load only donations of logged-in donor
    const filtered = allDonations.filter((d) => d.email === userEmail);
    setDonations(filtered);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Your Donation History</h2>

      {donations.length === 0 ? (
        <p>No donations found.</p>
      ) : (
        <table className="table table-bordered mt-3">
          <thead className="table-dark">
            <tr>
              <th>Category</th>
              <th>Item</th>
              <th>Quantity</th>
              <th>Condition</th>
              <th>Address</th>
              <th>Pincode</th>
              <th>City</th>
              <th>State</th>
            </tr>
          </thead>

          <tbody>
            {donations.map((d, i) => (
              <tr key={i}>
                <td>{d.category}</td>
                <td>{d.item}</td>
                <td>{d.quantity}</td>
                <td>{d.condition}</td>
                <td>{d.address}</td>
                <td>{d.pincode}</td>
                <td>{d.city}</td>
                <td>{d.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DonationHistory;
