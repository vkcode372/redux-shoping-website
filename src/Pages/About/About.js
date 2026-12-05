import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className="container py-5">
      <section className="row align-items-center g-4">
        <div className="col-lg-8 mx-auto text-center">
          <p className="text-uppercase text-primary fw-semibold mb-2">About FreshFinds</p>
          <h1 className="display-5 fw-bold mb-3">A simpler way to find your next favorite thing.</h1>
          <p className="lead text-secondary mb-4">
            FreshFinds brings a wide range of everyday products together in one easy-to-explore
            online shop. Browse by category, search for something specific, and view the details
            before adding an item to your cart.
          </p>
          <Link className="btn btn-primary px-4 py-2" to="/">Explore the shop</Link>
        </div>
      </section>

      <section className="row g-4 mt-4" aria-label="What you can do on FreshFinds">
        <div className="col-md-4">
          <div className="h-100 p-4 border rounded-3">
            <h2 className="h5 fw-bold">Browse with ease</h2>
            <p className="text-secondary mb-0">
              Explore product categories and find collections that match what you are looking for.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="h-100 p-4 border rounded-3">
            <h2 className="h5 fw-bold">Find the details</h2>
            <p className="text-secondary mb-0">
              Search products and open their detail pages to review descriptions, ratings, and prices.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="h-100 p-4 border rounded-3">
            <h2 className="h5 fw-bold">Keep it all together</h2>
            <p className="text-secondary mb-0">
              Add products to your cart and review your selections in one convenient place.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About