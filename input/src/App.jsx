import { useState } from "react";
import "./index.css";

function Inputfield() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const [submit, setSubmit] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmit(form);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          placeholder="Enter your name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <br />

        <input
          className="input"
          type="number"
          placeholder="Enter your age"
          name="age"
          value={form.age}
          onChange={handleChange}
        />
        <br />

        <input
          className="input"
          type="email"
          placeholder="Enter your email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <br />

        <input
          className="input"
          type="number"
          placeholder="Enter your phone number"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
        <br />

        <select
          className="select"
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="" disabled>
            Gender
          </option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        <br />

        <textarea
          className="textarea"
          placeholder="Enter your address"
          name="address"
          value={form.address}
          onChange={handleChange}
        />
        <br />

        <input
          className="input"
          type="text"
          placeholder="Enter your city"
          name="city"
          value={form.city}
          onChange={handleChange}
        />
        <br />

        <input
          className="input"
          type="text"
          placeholder="Enter your state"
          name="state"
          value={form.state}
          onChange={handleChange}
        />
        <br />

        <input
          className="input"
          type="number"
          placeholder="Enter your ZIP"
          name="zip"
          value={form.zip}
          onChange={handleChange}
        />
        <br />

        <select
          className="select"
          name="country"
          value={form.country}
          onChange={handleChange}
        >
          <option value="" disabled>
            Country
          </option>
          <option value="Bangladesh">Bangladesh</option>
          <option value="India">India</option>
          <option value="Pakistan">Pakistan</option>
          <option value="Srilanka">Srilanka</option>
          <option value="Afghanistan">Afghanistan</option>
          <option value="Nepal">Nepal</option>
          <option value="Bhutan">Bhutan</option>
          <option value="Mayanmar">Mayanmar</option>
          <option value="Maldives">Maldives</option>
        </select>
        <br />

        <button className="button">Submit</button>

        <div className="output">
          <h2>Details</h2>
          <p>Name: {submit?.name}</p>
          <p>Age: {submit?.age}</p>
          <p>Email: {submit?.email}</p>
          <p>Phone Number: {submit?.phone}</p>
          <p>Gender: {submit?.gender}</p>
          <p>Address: {submit?.address}</p>
          <p>City: {submit?.city}</p>
          <p>State: {submit?.state}</p>
          <p>ZIP: {submit?.zip}</p>
          <p>Country: {submit?.country}</p>
        </div>
      </form>
    </div>
  );
}

export default Inputfield;