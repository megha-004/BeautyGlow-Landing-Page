import React from 'react';
import img from '../assets/herobg.jpg'

const Contact = () => (
  <div className="h-screen flex flex-col justify-center items-center text-center px-4 bg-cover bg-center"
    style={{ backgroundImage: `url(${img})` }}>
    <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
    <p className="text-lg max-w-xl mx-auto mb-4">Feedback? We'd love to hear from you!</p>
    <form className="max-w-md mx-auto flex flex-col gap-4">

      <input type="text" placeholder="Name" className="p-2 border rounded" />

      <input type="email" placeholder="Email" className="p-2 border rounded" />

      <input type="password" name="password" id="" placeholder='Enter your Password' className="p-2 border rounded text-gray-500"/>

      <input type="password" name="confirm" id="" placeholder='Confirm Password'className="p-2 border rounded text-gray-500"/>

      <select name="country" className="p-2 border rounded text-gray-500">
        <option value="">-- Select Country --</option>
        <option value="India">India</option>
        <option value="UK">UK</option>
        <option value="USA">USA</option>
      </select>

      <div className='d-flex space-x-3'>
        <label htmlFor="Gender" className="p-2 border rounded text-gray-500">Gender: </label>
        <input type="radio" name="gender" id="" />
        <label htmlFor="male" className=" text-gray-500">Male</label>
        <input type="radio" name="gender" id="" />
        <label htmlFor="female" className=" text-gray-500">Female</label>
        <input type="radio" name="gender" id="" />
        <label htmlFor="other" className=" text-gray-500">Other</label>
      </div>

      <textarea placeholder="Message" className="p-2 border rounded"></textarea>
      <button className="bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">Submit</button>
    </form>
  </div>
);

export default Contact;
