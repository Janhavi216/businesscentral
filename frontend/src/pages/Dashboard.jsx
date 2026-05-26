import React from "react";

function Dashboard() {

  return (

    <div className="min-h-screen bg-[#f5f5f7] pb-24">

      {/* TOP NAVBAR */}

      <div className="flex items-center justify-between px-5 py-4 bg-white border-b">

        <div className="flex items-center gap-4">

          <button className="text-blue-700 text-2xl">
            ☰
          </button>

          <h1 className="text-2xl font-bold text-blue-700 leading-7">
            Business Central
          </h1>

        </div>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-12 h-12 rounded-full border-2 border-black"
        />

      </div>


      {/* MAIN CONTENT */}

      <div className="p-5">

        {/* GREETING */}

        <h1 className="text-5xl font-bold text-black mt-4">
          Good Morning, Alex
        </h1>

        <p className="text-gray-600 text-xl mt-3 leading-8">
          Here's what's happening with Business
          Central today.
        </p>


        {/* ACTION BUTTONS */}

        <div className="flex gap-4 mt-6">

          <button className="flex items-center gap-3 bg-white border px-5 py-4 rounded-xl shadow-sm text-lg">

            📅 Oct 24 - Oct 31

          </button>

          <button className="bg-blue-700 text-white px-6 py-4 rounded-xl shadow-md text-lg font-semibold">

            ⬇ Export Reports

          </button>

        </div>


        {/* CARD 1 */}

        <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm border">

          <div className="flex justify-between items-start">

            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
              💳
            </div>

            <p className="text-green-500 text-2xl font-semibold">
              ↗ +12.5%
            </p>

          </div>

          <p className="text-gray-500 text-lg mt-8 tracking-widest">
            TOTAL SALES
          </p>

          <h1 className="text-6xl font-bold mt-3">
            $42,850.00
          </h1>

        </div>


        {/* CARD 2 */}

        <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm border">

          <div className="flex justify-between items-start">

            <div className="w-16 h-16 rounded-2xl bg-yellow-100 flex items-center justify-center text-3xl">
              ⚠️
            </div>

            <p className="text-gray-600 text-2xl">
              4 items low
            </p>

          </div>

          <p className="text-gray-500 text-lg mt-8 tracking-widest">
            INVENTORY STATUS
          </p>

          <h1 className="text-6xl font-bold mt-3">
            Critical Alerts
          </h1>

        </div>


        {/* CARD 3 */}

        <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm border">

          <div className="flex justify-between items-start">

            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl">
              👥
            </div>

            <p className="text-green-500 text-2xl font-semibold">
              ↗ +8.2%
            </p>

          </div>

          <p className="text-gray-500 text-lg mt-8 tracking-widest">
            NEW CUSTOMERS
          </p>

          <h1 className="text-6xl font-bold mt-3">
            1,248
          </h1>

        </div>


        {/* SALES PERFORMANCE */}

        <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm border">

          <div className="flex justify-between items-center">

            <h1 className="text-5xl font-bold leading-tight">
              Sales
              <br />
              Performance
            </h1>

            <div className="flex gap-3">

              <button className="bg-gray-100 px-4 py-2 rounded-full text-sm">
                Weekly
              </button>

              <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                Monthly
              </button>

            </div>

          </div>


          {/* CHART */}

          <div className="flex items-end justify-between h-80 mt-10 px-3">

            <div className="w-10 h-24 bg-gray-200 rounded-t-xl"></div>

            <div className="w-10 h-40 bg-gray-200 rounded-t-xl"></div>

            <div className="w-10 h-28 bg-gray-200 rounded-t-xl"></div>

            <div className="w-10 h-64 bg-blue-700 rounded-t-xl"></div>

            <div className="w-10 h-36 bg-gray-200 rounded-t-xl"></div>

            <div className="w-10 h-48 bg-gray-200 rounded-t-xl"></div>

            <div className="w-10 h-32 bg-gray-200 rounded-t-xl"></div>

          </div>


          {/* DAYS */}

          <div className="flex justify-between mt-6 text-gray-700 text-lg px-2">

            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
            <span>SUN</span>

          </div>

        </div>


        {/* ACTIVITY */}

        <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm border">

          <div className="flex justify-between items-center">

            <h1 className="text-5xl font-bold">
              Activity
            </h1>

            <button className="text-blue-700 text-2xl font-semibold">
              View All
            </button>

          </div>


          {/* ACTIVITY ITEM */}

          <div className="flex items-start gap-4 mt-8">

            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="user"
              className="w-14 h-14 rounded-full"
            />

            <div>

              <h2 className="text-2xl font-semibold">
                Sarah Jenkins
              </h2>

              <p className="text-gray-600 text-lg">
                Purchased Deluxe Widget Pack
              </p>

              <p className="text-gray-400 mt-1">
                2 mins ago
              </p>

            </div>

          </div>


          <div className="flex items-start gap-4 mt-8">

            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
              🗂
            </div>

            <div>

              <h2 className="text-2xl font-semibold">
                Stock Replenished
              </h2>

              <p className="text-gray-600 text-lg">
                350 units of SKU-402 added
              </p>

              <p className="text-gray-400 mt-1">
                45 mins ago
              </p>

            </div>

          </div>


          <div className="flex items-start gap-4 mt-8">

            <img
              src="https://i.pravatar.cc/100?img=15"
              alt="user"
              className="w-14 h-14 rounded-full"
            />

            <div>

              <h2 className="text-2xl font-semibold">
                Marcus Thorne
              </h2>

              <p className="text-gray-600 text-lg">
                Requested a quote for Bulk Order
              </p>

              <p className="text-gray-400 mt-1">
                2 hours ago
              </p>

            </div>

          </div>

        </div>


        {/* BOTTOM STATS */}

        <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm border">

          <div className="flex gap-4">

            <div className="flex-1 bg-gray-50 rounded-2xl p-5">

              <p className="text-gray-500 text-lg tracking-widest">
                PROJECTED REVENUE
              </p>

              <h1 className="text-blue-700 text-5xl font-bold mt-4">
                $125.4k
              </h1>

            </div>

            <div className="flex-1 bg-gray-50 rounded-2xl p-5">

              <p className="text-gray-500 text-lg tracking-widest">
                NET GROWTH
              </p>

              <h1 className="text-green-500 text-5xl font-bold mt-4">
                +24.2%
              </h1>

            </div>

          </div>


          <div className="border border-dashed border-blue-300 rounded-full text-center py-3 mt-6 text-blue-400 italic text-lg">

            Advanced predictive insights arriving soon

          </div>

        </div>

      </div>


      {/* FLOATING BUTTON */}

      <button className="fixed bottom-28 right-6 w-20 h-20 rounded-full bg-blue-700 text-white text-5xl shadow-2xl">

        +

      </button>


      {/* BOTTOM NAVBAR */}

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-4">

        <div className="flex flex-col items-center text-blue-700">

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

        <div className="flex flex-col items-center text-gray-400">

          <span className="text-3xl">👥</span>

          <span className="text-sm mt-1">
            CRM
          </span>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;