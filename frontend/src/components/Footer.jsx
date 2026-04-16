import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
     <div className="px-6 md:px-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-12 my-10 mt-24 text-sm items-start">
        {/* Left Section */}
        <div className="flex flex-col items-start gap-4">
  <img className="w-28 mt-1" src={assets.logo} alt="Logo" />
  <p className="text-gray-600 leading-6 md:max-w-[75%]">
    <strong>CareConnect – Effortless Healthcare Scheduling

</strong> <br />Patients can instantly book appointments with trusted doctors—from routine check-ups to specialist care—in just a few clicks. Designed for modern healthcare, we save time for both patients and providers.
  </p>
</div>
        {/* Middle Section */}
        <div>
          <p className="text-lg font-semibold mb-4">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <p className="text-lg font-semibold mb-4">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+91-90000-90000</li>
            <li>customersupport@careconnect.in</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <hr className="border-gray-300" />
      <p className="py-4 text-sm text-center text-gray-600">
        © 2026 CareConnect.in — All Rights Reserved.
      </p>
    </div>
  )
}

export default Footer