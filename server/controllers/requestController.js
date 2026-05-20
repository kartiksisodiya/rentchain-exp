import Request from "../models/Request.js";
import Property from "../models/Property.js";

/* Create Request */
export const createRequest = async (req, res) => {
  try {
    const { propertyId, message } = req.body;

    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const request = await Request.create({
      property: propertyId,
      tenant: req.user._id,
      landlord: property.landlord,
      message,
    });

    res.status(201).json({
      success: true,
      request,
    });
  } catch (err) {
    console.error("CREATE REQUEST ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* Landlord Requests */
export const getLandlordRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      landlord: req.user._id,
    })
      .populate("tenant", "name email")
      .populate("property", "title location");

    res.json({
      success: true,
      requests,
    });
  } catch (err) {
    console.error("GET REQUESTS ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};