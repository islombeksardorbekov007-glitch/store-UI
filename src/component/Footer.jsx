import React from 'react'

const CURRENT_YEAR = new Date().getFullYear()

const Footer = () => {
  return (
    <footer id="contact" className="bg-base-200 text-base-content mt-12">
      <div className="footer sm:footer-horizontal mx-auto max-w-[80%] py-10">
        <aside>
          <span className="text-xl font-bold">
            Store<span className="text-primary">UI</span>
          </span>
          <p className="text-sm text-base-content/70">
            Built with React, Tailwind CSS, daisyUI &amp; Axios.
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Shop</h6>
          <a href="#products" className="link link-hover">All Products</a>
          <a href="#featured" className="link link-hover">Featured</a>
          <a href="#products" className="link link-hover">Categories</a>
        </nav>
        <nav>
          <h6 className="footer-title">Company</h6>
          <a href="#products" className="link link-hover">About us</a>
          <a href="#contact" className="link link-hover">Contact</a>
        </nav>
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a href="#contact" className="link link-hover">Terms of use</a>
          <a href="#contact" className="link link-hover">Privacy policy</a>
        </nav>
      </div>
      <div className="border-t border-base-300">
        <div className="mx-auto max-w-[80%] py-4 text-center text-xs text-base-content/60">
          © {CURRENT_YEAR} StoreUI. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
