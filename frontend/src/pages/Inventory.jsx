import React from "react";

function Inventory() {

  const products = [
    {
      id: 1,
      name: "Laptop",
      stock: 15,
      price: "₹85,000",
    },
    {
      id: 2,
      name: "Mobile Phone",
      stock: 28,
      price: "₹45,000",
    },
    {
      id: 3,
      name: "Headphones",
      stock: 50,
      price: "₹5,000",
    },
  ];

  return (

    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}

      <div className="w-64 bg-black text-white p-6">

        <h1 className="text-3xl font-bold mb-10">
          Business Central
        </h1>

        <ul className="space-y-6">

          <li className="hover:text-blue-400 cursor-pointer">
            Dashboard
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
            Customers
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
            Sales
          </li>

          <li className="text-blue-400 font-semibold cursor-pointer">
            Inventory
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
            Settings
          </li>

        </ul>

      </div>


      {/* MAIN CONTENT */}

      <div className="flex-1 p-8">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-10">

          <div>

            <h1 className="text-4xl font-bold text-gray-800">
              Inventory
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your product inventory
            </p>

          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow-lg">

            + Add Product

          </button>

        </div>


        {/* PRODUCT CARDS */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {products.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
            >

              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold mb-5">

                {product.name.charAt(0)}

              </div>

              <h2 className="text-2xl font-semibold text-gray-800">

                {product.name}

              </h2>

              <p className="text-gray-500 mt-3">

                Stock: {product.stock}

              </p>

              <p className="text-green-600 font-bold text-xl mt-2">

                {product.price}

              </p>

              <div className="flex gap-3 mt-6">

                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">

                  View

                </button>

                <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg">

                  Edit

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default Inventory;