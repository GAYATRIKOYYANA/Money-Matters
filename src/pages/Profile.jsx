
import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useApp } from "../context/AppContext";
import "./Profile.css";

export default function Profile() {
  const { user } = useApp();

  const [profile, setProfile] = useState({
    name: user?.name || "Charlene Reed",
    username: user?.username || "Charlene Reed",
    email: user?.email || "charlenereed@gmail.com",
    password: "",
    dateOfBirth: "1990-01-25",
    presentAddress: "San Jose, California, USA",
    permanentAddress: "San Jose, California, USA",
    city: "San Jose",
    postalCode: "45962",
    country: "USA",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem("money-matters-profile");

    if (savedProfile) {
      setProfile((previous) => ({
        ...previous,
        ...JSON.parse(savedProfile),
      }));
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    localStorage.setItem(
      "money-matters-profile",
      JSON.stringify(profile)
    );

    setMessage("Profile details saved successfully!");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const fields = [
    { label: "Your Name", name: "name", type: "text" },
    { label: "User Name", name: "username", type: "text" },
    { label: "Email", name: "email", type: "email" },
    { label: "Password", name: "password", type: "password", placeholder: "Enter new password" },
    { label: "Date of Birth", name: "dateOfBirth", type: "date" },
    { label: "Present Address", name: "presentAddress", type: "text" },
    { label: "Permanent Address", name: "permanentAddress", type: "text" },
    { label: "City", name: "city", type: "text" },
    { label: "Postal Code", name: "postalCode", type: "text" },
    { label: "Country", name: "country", type: "text" },
  ];

  return (
    <>
      <Header title="Profile" />

      <div className="page-content profile-page">
        <form className="profile-card" onSubmit={handleSubmit}>
          <div className="profile-avatar">
            <img
              src={user?.avatar || "https://i.pravatar.cc/150?img=47"}
              alt="Profile"
            />
          </div>

          <div className="profile-form">
            {fields.map((field) => (
              <div className="profile-field" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>

                <input
                  id={field.name}
                  type={field.type}
                  name={field.name}
                  value={profile[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder || field.label}
                />
              </div>
            ))}
          </div>

          <div className="profile-actions">
            {message && (
              <p className="profile-success">{message}</p>
            )}

            <button type="submit" className="profile-save-btn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
