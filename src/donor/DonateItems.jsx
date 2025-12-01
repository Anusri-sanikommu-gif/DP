import { useState, useEffect } from "react";

function DonateItems() {
  const [form, setForm] = useState({
    category: "",
    item: "",
    quantity: "",
    condition: "",
    address: "",
    pincode: "",
    city: "",
    state: ""
  });

  const [donations, setDonations] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // Load only logged-in user's donations
  useEffect(() => {
    const allDonations = JSON.parse(localStorage.getItem("donations")) || [];
    const userEmail = localStorage.getItem("loggedInUser");

    const userDonations = allDonations.filter((d) => d.email === userEmail);
    setDonations(userDonations);
  }, []);

  // Fetch city & state using pincode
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
    } catch (err) {
      console.error("Location fetch error:", err);
    }
  };

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "pincode") {
      fetchLocation(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.category ||
      !form.item ||
      !form.quantity ||
      !form.condition ||
      !form.address ||
      !form.pincode
    ) {
      alert("All fields including address & pincode are required!");
      return;
    }

    const userEmail = localStorage.getItem("loggedInUser");
    let allDonations = JSON.parse(localStorage.getItem("donations")) || [];

    if (editIndex !== null) {
      // Find this user's correct item inside global list
      const indexInGlobal = allDonations.findIndex(
        (d) =>
          d.email === userEmail &&
          d.item === donations[editIndex].item &&
          d.address === donations[editIndex].address
      );

      allDonations[indexInGlobal] = { ...form, email: userEmail };
      setEditIndex(null);
    } else {
      allDonations.push({ ...form, email: userEmail });
    }

    localStorage.setItem("donations", JSON.stringify(allDonations));

    // Refresh only user's donations
    const updatedUserDonations = allDonations.filter(
      (d) => d.email === userEmail
    );
    setDonations(updatedUserDonations);

    // Clear form
    setForm({
      category: "",
      item: "",
      quantity: "",
      condition: "",
      address: "",
      pincode: "",
      city: "",
      state: ""
    });
  };

  const handleEdit = (index) => {
    setForm(donations[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const userEmail = localStorage.getItem("loggedInUser");
    let allDonations = JSON.parse(localStorage.getItem("donations")) || [];

    const filteredAll = allDonations.filter(
      (d) =>
        !(
          d.email === userEmail &&
          d.item === donations[index].item &&
          d.address === donations[index].address
        )
    );

    localStorage.setItem("donations", JSON.stringify(filteredAll));

    // Reload only user's donations
    const updatedUserDonations = filteredAll.filter(
      (d) => d.email === userEmail
    );
    setDonations(updatedUserDonations);
  };

  return (
    <div className="container mt-4">
      <h2>Donate Items</h2>

      <div className="card p-3 mt-3 shadow">
        <form onSubmit={handleSubmit}>

          {/* CATEGORY */}
          <div className="mb-2">
            <label>Category:</label>
            <select
              name="category"
              className="form-select"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Food">Food</option>
              <option value="Clothing">Clothing</option>
              <option value="Medicines">Medicines</option>
              <option value="Others">Others</option>
            </select>
          </div>

          {/* ITEM NAME */}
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

          {/* QUANTITY */}
          <div className="mb-2">
            <label>Quantity:</label>
            <input
              type="text"
              name="quantity"
              className="form-control"
              placeholder="Example: 5 kg, 10 packets, 3 liters"
              value={form.quantity}
              onChange={handleChange}
            />
          </div>

          {/* CONDITION */}
          <div className="mb-2">
            <label>Condition:</label>
            <select
              name="condition"
              className="form-select"
              value={form.condition}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="New">New</option>
              <option value="Used - Good">Used - Good</option>
            </select>
          </div>

          {/* ADDRESS */}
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

          {/* PINCODE */}
          <div className="mb-2">
            <label>Pincode:</label>
            <input
              type="text"
              name="pincode"
              className="form-control"
              placeholder="Enter Pincode"
              value={form.pincode}
              onChange={handleChange}
            />
          </div>

          {/* CITY */}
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

          {/* STATE */}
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
            {editIndex !== null ? "Update Donation" : "Add Donation"}
          </button>
        </form>
      </div>

      {/* Donation List */}
      <div className="mt-4">
        <h3>Your Donations</h3>

        {donations.length === 0 ? (
          <p>No donations yet.</p>
        ) : (
          <ul className="list-group">
            {donations.map((d, i) => (
              <li
                key={i}
                className="list-group-item d-flex justify-content-between"
              >
                <div>
                  <strong>{d.category}</strong> - {d.item} ({d.quantity})
                  <br />
                  {d.address}, {d.city}, {d.state} - {d.pincode}
                </div>

                <div>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(i)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(i)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}

export default DonateItems;
