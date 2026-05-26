import Customer from "../models/Customer.js";

export const getCustomers = async (req, res) => {

  try {

    const customers = await Customer.find();

    res.json(customers);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};