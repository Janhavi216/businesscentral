import React from "react";

function Settings() {

  return (

    <div className="min-h-screen bg-[#f5f5f7] pb-32">

      {/* TOP NAVBAR */}

      <div className="flex items-center justify-between px-5 py-4 bg-white border-b">

        <div className="flex items-center gap-4">

          <button className="text-2xl text-gray-700">
            ☰
          </button>

          <h1 className="text-3xl font-bold text-black">
            Settings
          </h1>

        </div>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-12 h-12 rounded-full border-2 border-blue-700"
        />

      </div>


      {/* PAGE CONTENT */}

      <div className="p-5">

        {/* PROFILE CARD */}

        <div className="bg-white rounded-3xl shadow-sm border overflow-hidden relative">

          {/* TOP CURVE */}

          <div className="absolute top-0 right-0 w-48 h-48 bg-[#eef1f8] rounded-full translate-x-16 -translate-y-16"></div>


          <div className="relative flex flex-col items-center pt-10 pb-8 px-6">

            {/* PROFILE IMAGE */}

            <div className="relative">

              <img
                src="https://i.pravatar.cc/300"
                alt="profile"
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />

              {/* CAMERA BUTTON */}

              <button className="absolute bottom-0 right-0 w-14 h-14 bg-blue-700 rounded-full text-white text-xl shadow-lg">

                📷

              </button>

            </div>


            {/* NAME */}

            <h1 className="text-5xl font-bold text-black mt-8">
              Alex Rivera
            </h1>


            {/* BADGES */}

            <div className="flex items-center gap-3 mt-4 flex-wrap justify-center">

              <div className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold tracking-wide">

                Platform Owner

              </div>

              <div className="text-gray-400 text-lg flex items-center gap-1">

                ✦ Premium Account

              </div>

            </div>


            {/* DESCRIPTION */}

            <p className="text-gray-500 text-xl text-center leading-9 mt-6">

              Managing business operations since
              January 2023.

            </p>

          </div>

        </div>


        {/* ACCOUNT SETTINGS */}

        <div className="bg-white rounded-3xl shadow-sm border mt-8 p-6">

          <div className="flex items-center gap-3">

            <span className="text-blue-700 text-2xl">
              👤
            </span>

            <h2 className="text-4xl font-bold">
              Account Settings
            </h2>

          </div>


          {/* FULL NAME */}

          <div className="mt-8">

            <label className="text-gray-500 text-lg tracking-wide">

              FULL NAME

            </label>

            <input
              type="text"
              value="Alex Rivera"
              readOnly
              className="w-full mt-3 border rounded-2xl px-5 py-5 text-2xl bg-white outline-none"
            />

          </div>


          {/* EMAIL */}

          <div className="mt-6">

            <label className="text-gray-500 text-lg tracking-wide">

              EMAIL ADDRESS

            </label>

            <input
              type="text"
              value="alex.rivera@platform.com"
              readOnly
              className="w-full mt-3 border rounded-2xl px-5 py-5 text-2xl bg-white outline-none"
            />

          </div>


          {/* PHONE */}

          <div className="mt-6">

            <label className="text-gray-500 text-lg tracking-wide">

              PHONE NUMBER

            </label>

            <input
              type="text"
              value="+1 (555) 012-3456"
              readOnly
              className="w-full mt-3 border rounded-2xl px-5 py-5 text-2xl bg-white outline-none"
            />

          </div>

        </div>


        {/* BUSINESS INFO */}

        <div className="bg-white rounded-3xl shadow-sm border mt-8 p-6">

          <div className="flex items-center gap-3">

            <span className="text-blue-700 text-2xl">
              🏢
            </span>

            <h2 className="text-4xl font-bold">
              Business Info
            </h2>

          </div>


          {/* BUSINESS NAME */}

          <div className="mt-8">

            <label className="text-gray-500 text-lg tracking-wide">

              BUSINESS NAME

            </label>

            <input
              type="text"
              value="Rivera Solutions Group"
              readOnly
              className="w-full mt-3 border rounded-2xl px-5 py-5 text-2xl bg-white outline-none"
            />

          </div>


          {/* CATEGORY */}

          <div className="mt-6">

            <label className="text-gray-500 text-lg tracking-wide">

              CATEGORY

            </label>

            <div className="w-full mt-3 border rounded-2xl px-5 py-5 flex items-center justify-between text-2xl bg-white">

              <span>
                Professional Services
              </span>

              <span className="text-gray-400">
                ˅
              </span>

            </div>

          </div>


          {/* ADDRESS */}

          <div className="mt-6">

            <label className="text-gray-500 text-lg tracking-wide">

              BUSINESS ADDRESS

            </label>

            <textarea
              readOnly
              value="123 Commerce Way, Suite 500, San Francisco, CA 94103"
              className="w-full mt-3 border rounded-2xl px-5 py-5 text-2xl bg-white outline-none resize-none h-32"
            />

          </div>

        </div>


        {/* SECURITY */}

        <div className="bg-white rounded-3xl shadow-sm border mt-8 p-6">

          <div className="flex items-center gap-3">

            <span className="text-blue-700 text-2xl">
              🛡️
            </span>

            <h2 className="text-4xl font-bold">
              Security
            </h2>

          </div>


          {/* PASSWORD CARD */}

          <div className="bg-[#f7f7fa] rounded-3xl p-5 mt-8">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-2xl shadow-sm">

                🔑

              </div>

              <div>

                <h3 className="text-2xl font-bold">
                  Account Password
                </h3>

                <p className="text-gray-500 text-lg mt-1">
                  Last changed 3 months ago
                </p>

              </div>

            </div>


            <button className="w-full bg-blue-700 text-white rounded-xl py-4 text-2xl font-semibold mt-6 shadow-md">

              Reset Password

            </button>

          </div>


          {/* 2FA CARD */}

          <div className="bg-white border rounded-3xl p-5 mt-6">

            <div className="flex items-center gap-4">

              <div className="w-14 h-14 rounded-full bg-[#f7f7fa] flex items-center justify-center text-2xl">

                ✅

              </div>

              <div>

                <h3 className="text-2xl font-bold leading-8">

                  Two-Factor
                  <br />
                  Authentication

                </h3>

                <p className="text-gray-500 text-lg mt-2">
                  Enabled for extra security
                </p>

              </div>

            </div>


            <button className="w-full border rounded-xl py-4 text-2xl font-semibold mt-6 bg-white">

              Manage 2FA

            </button>

          </div>

        </div>


        {/* ACTION BUTTONS */}

        <div className="flex items-center justify-between mt-10 gap-5">

          <button className="flex-1 text-2xl font-semibold text-gray-700 py-5">

            Discard
            <br />
            Changes

          </button>

          <button className="flex-1 bg-blue-700 text-white rounded-2xl py-5 text-2xl font-bold shadow-xl">

            Save Profile
            <br />
            Settings

          </button>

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

          <span className="text-3xl">🧭</span>

          <span className="text-sm mt-1">
            Explore
          </span>

        </div>

        <div className="flex flex-col items-center text-gray-400">

          <span className="text-3xl">📊</span>

          <span className="text-sm mt-1">
            Insights
          </span>

        </div>

        <div className="flex flex-col items-center text-blue-700">

          <span className="text-3xl">⚙️</span>

          <span className="text-sm mt-1">
            Settings
          </span>

        </div>

      </div>

    </div>

  );
}

export default Settings;