import React from "react";

function Sales() {

  const salesData = [
    {
      id: 1,
      product: "Laptop",
      customer: "Alex Rivera",
      amount: "₹85,000",
      status: "Completed",
    },
    {
      id: 2,
      product: "Mobile Phone",
      customer: "Sarah Chen",
      amount: "₹45,000",
      status: "Pending",
    },
    {
      id: 3,
      product: "Headphones",
      customer: "John Smith",
      amount: "₹5,000",
      status: "Completed",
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

          <li className="text-blue-400 font-semibold cursor-pointer">
            Sales
          </li>

          <li className="hover:text-blue-400 cursor-pointer">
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
              Sales
            </h1>

            <p className="text-gray-500 mt-2">
              Monitor your sales performance
            </p>

          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow-lg">

            + New Sale

          </button>

        </div>


        {/* SALES TABLE */}

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-200">

              <tr>

                <th className="text-left p-4">
                  Product
                </th>

                <th className="text-left p-4">
                  Customer
                </th>

                <th className="text-left p-4">
                  Amount
                </th>

                <th className="text-left p-4">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {salesData.map((sale) => (

                <tr
                  key={sale.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-medium">
                    {sale.product}
                  </td>

                  <td className="p-4">
                    {sale.customer}
                  </td>

                  <td className="p-4 text-green-600 font-semibold">
                    {sale.amount}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        sale.status === "Completed"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >

                      {sale.status}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Sales;