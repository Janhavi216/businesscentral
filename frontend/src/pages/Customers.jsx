import React, { useEffect, useState } from "react";
import axios from "axios";

function Customers() {

  const [customers, setCustomers] = useState([]);
  useEffect(() => {

  const fetchCustomers = async () => {

    const response = await axios.get(
      "http://localhost:5000/api/customers"
    );

    setCustomers(response.data);

  };

  fetchCustomers();

}, []);

  return (

    <div className="min-h-screen bg-[#f5f5f7] pb-28">

      {/* TOP NAVBAR */}

      <div className="flex items-center justify-between px-5 py-4 bg-white border-b">

        <div className="flex items-center gap-4">

          <button className="text-blue-700 text-2xl">
            ☰
          </button>

          <h1 className="text-2xl font-bold text-blue-700">
            Business Central
          </h1>

        </div>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-12 h-12 rounded-full border-2 border-black"
        />

      </div>


      {/* PAGE CONTENT */}

      <div className="p-5">

        {/* TITLE */}

        <h1 className="text-5xl font-bold text-black mt-5">
          Customer Relations
        </h1>

        <p className="text-gray-600 text-xl mt-3 leading-8">
          Manage your client directory and loyalty
          program.
        </p>


        {/* ADD BUTTON */}

        <button className="w-full bg-blue-700 text-white py-5 rounded-2xl text-xl font-semibold mt-6 shadow-lg">

          👥+ Add Customer

        </button>


        {/* SEARCH */}

        <div className="bg-white border rounded-2xl flex items-center px-4 py-4 mt-8">

          <span className="text-gray-400 text-2xl">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search by name, email or status..."
            className="ml-3 w-full outline-none text-lg bg-transparent"
          />

        </div>


        {/* FILTERS */}

        <div className="bg-white border rounded-2xl flex items-center justify-between px-4 py-5 mt-5">

          <div className="flex items-center gap-3">

            <span className="text-gray-500 text-xl">
              ☰
            </span>

            <span className="text-lg">
              All Status
            </span>

          </div>

          <span className="text-xl text-gray-500">
            ˅
          </span>

        </div>


        <div className="bg-white border rounded-2xl flex items-center justify-between px-4 py-5 mt-4">

          <div className="flex items-center gap-3">

            <span className="text-gray-500 text-xl">
              ☰
            </span>

            <span className="text-lg">
              Last Purchase
            </span>

          </div>

          <span className="text-xl text-gray-500">
            ˅
          </span>

        </div>


        {/* CUSTOMER CARDS */}

        {customers.map((customer, index) => (

          <div
            key={index}
            className="bg-white rounded-3xl p-5 mt-8 border shadow-sm"
          >

            {/* TOP */}

            <div className="flex justify-between">

              <div className="flex gap-4">

                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${customer.color}`}>

                  {customer.initials}

                </div>

                <div>

                  <h2 className="text-3xl font-semibold">
                    {customer.name}
                  </h2>

                  <p className={`mt-1 text-lg ${customer.memberColor}`}>

                    ✦ {customer.membership}

                  </p>

                </div>

              </div>

              <button className="text-2xl text-gray-400">
                ⋮
              </button>

            </div>


            {/* LINE */}

            <div className="border-t mt-5"></div>


            {/* EMAIL */}

            <div className="flex items-center gap-3 mt-5 text-gray-600 text-lg">

              <span>✉</span>

              <span>{customer.email}</span>

            </div>


            {/* PHONE */}

            <div className="flex items-center gap-3 mt-3 text-gray-600 text-lg">

              <span>📞</span>

              <span>{customer.phone}</span>

            </div>


            {/* LINE */}

            <div className="border-t mt-5"></div>


            {/* BOTTOM */}

            <div className="flex justify-between mt-5">

              <div>

                <p className="text-gray-400 text-sm tracking-widest">
                  LAST PURCHASE
                </p>

                <h3 className="text-2xl font-semibold mt-2">
                  {customer.purchase}
                </h3>

              </div>

              <div className="text-right">

                <p className="text-gray-400 text-sm tracking-widest">
                  TOTAL SPEND
                </p>

                <h3 className="text-3xl font-bold text-blue-700 mt-2">
                  {customer.spend}
                </h3>

              </div>

            </div>

          </div>

        ))}


        {/* ADD NEW ENTRY */}

        <div className="border-2 border-dashed border-gray-300 rounded-3xl py-14 mt-8 flex flex-col items-center justify-center">

          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl text-gray-400">

            👥+

          </div>

          <p className="text-gray-500 text-2xl mt-5">
            Add New Directory Entry
          </p>

        </div>


        {/* PAGINATION */}

        <div className="flex justify-between items-center mt-10">

          <div className="text-gray-600 text-xl leading-9">

            Showing 1 to
            <br />
            5 of 124
            <br />
            customers

          </div>


          <div className="flex gap-3">

            <button className="w-12 h-12 rounded-xl border bg-white text-xl">
              ‹
            </button>

            <button className="w-12 h-12 rounded-xl bg-blue-700 text-white text-xl">
              1
            </button>

            <button className="w-12 h-12 rounded-xl border bg-white text-xl text-gray-400">
              2
            </button>

            <button className="w-12 h-12 rounded-xl border bg-white text-xl text-gray-400">
              3
            </button>

            <button className="w-12 h-12 rounded-xl border bg-white text-xl">
              ›
            </button>

          </div>

        </div>

      </div>


      {/* BOTTOM NAVBAR */}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-4">

        <div className="flex flex-col items-center text-gray-400">

          <span className="text-3xl">🏠</span>

          <span className="text-sm mt-1">
            Home
          </span>

        </div>

        <div className="flex flex-col items-center text-gray-400">

          <span className="text-3xl">📦</span>

          <span className="text-sm mt-1">
            Stock
          </span>

        </div>

        <div className="flex flex-col items-center text-gray-400">

          <span className="text-3xl">📈</span>

          <span className="text-sm mt-1">
            Sales
          </span>

        </div>

        <div className="flex flex-col items-center text-blue-700">

          <span className="text-3xl">👥</span>

          <span className="text-sm mt-1">
            CRM
          </span>

        </div>

      </div>

    </div>

  );
}

export default Customers;