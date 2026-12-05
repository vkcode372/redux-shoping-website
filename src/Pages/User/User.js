import React, { useEffect } from 'react';
import "./user.css";
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearUser } from './UserSlice';

const User = () => {
  const userData=useSelector((state)=>state.user.UserDetails);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  useEffect(() => {
    if (!userData?.id) {
      navigate("/login", { replace: true });
    }
  }, [navigate, userData]);

  if (!userData?.id) {
    return null;
  }

  const address = userData.address;
  const addressText = address
    ? [address.address, address.city, address.state, address.postalCode].filter(Boolean).join(', ')
    : null;

  const profileDetails = [
    { label: 'Username', value: userData.username },
    { label: 'Email', value: userData.email },
    { label: 'Phone', value: userData.phone },
    { label: 'Age', value: userData.age },
    { label: 'Gender', value: userData.gender },
    { label: 'Birthday', value: userData.birthDate },
    { label: 'Address', value: addressText },
    { label: 'Company', value: userData.company?.name },
    { label: 'Job title', value: userData.company?.title }
  ];

  const logoutHandler = () => {
    dispatch(clearUser());
    navigate('/login', { replace: true });
  };

  return (
    <section className="profile-page">
      <div className="container py-5">
        <div className="profile-card">
          <div className="profile-banner">
            {userData.image
              ? <img src={userData.image} alt={`${userData.firstName || 'User'}'s profile`} className="profile-avatar" />
              : <div className="profile-avatar profile-avatar-fallback" aria-hidden="true">
                {(userData.firstName?.[0] || userData.username?.[0] || 'U').toUpperCase()}
              </div>}
            <div className="profile-heading">
              <p className="profile-eyebrow mb-1">My account</p>
              <h1>{[userData.firstName, userData.lastName].filter(Boolean).join(' ') || userData.username}</h1>
              <p className="mb-0">{userData.company?.title || 'FreshFinds customer'}</p>
            </div>
            <button type="button" onClick={logoutHandler} className="btn btn-outline-light profile-logout">
              Log out
            </button>
          </div>

          <div className="profile-content">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
              <div>
                <h2 className="h4 mb-1">Profile information</h2>
                <p className="text-muted mb-0">Your account details at a glance.</p>
              </div>
              <Link to="/" className="profile-shop-link">Continue shopping</Link>
            </div>
            <div className="row g-3">
              {profileDetails.map(({ label, value }) => (
                <div className="col-sm-6 col-lg-4" key={label}>
                  <div className="profile-detail">
                    <span>{label}</span>
                    <strong>{value || 'Not provided'}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default User;