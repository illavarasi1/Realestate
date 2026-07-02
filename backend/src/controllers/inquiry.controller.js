import InquiryModel from "../models/inquiry.model.js";
import PropertyModel from "../models/property.model.js";

export const createInquiry = async (req, res, next) => {
  try {
    const { property_id, name, email, phone, message } = req.body;
    const sender_id = req.user.id;
    const property = await PropertyModel.getById(property_id);
    if (!property)
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    if (property.owner_id === sender_id)
      return res
        .status(400)
        .json({
          success: false,
          message: "You cannot inquire on your own property",
        });
    if (await InquiryModel.checkDuplicate(property_id, sender_id))
      return res
        .status(409)
        .json({
          success: false,
          message:
            "You already sent an inquiry for this property. Please wait 24 hours.",
        });
    const data = await InquiryModel.create({
      property_id,
      sender_id,
      owner_id: property.owner_id,
      name,
      email,
      phone,
      message,
    });
    res
      .status(201)
      .json({ success: true, message: "Inquiry sent successfully", data });
  } catch (err) {
    next(err);
  }
};

export const getMySentInquiries = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await InquiryModel.getSentByUser(req.user.id),
    });
  } catch (err) {
    next(err);
  }
};
export const getReceivedInquiries = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await InquiryModel.getReceivedByOwner(req.user.id),
    });
  } catch (err) {
    next(err);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["read", "replied"].includes(status))
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    const inq = await InquiryModel.findById(req.params.id);
    if (!inq)
      return res
        .status(404)
        .json({ success: false, message: "Inquiry not found" });
    if (inq.owner_id !== req.user.id && req.user.role !== "admin")
      return res.status(403).json({ success: false, message: "Forbidden" });
    res.json({
      success: true,
      data: await InquiryModel.updateStatus(req.params.id, status),
    });
  } catch (err) {
    next(err);
  }
};

export const getAllInquiries = async (req, res, next) => {
  try {
    res.json({ success: true, data: await InquiryModel.getAll() });
  } catch (err) {
    next(err);
  }
};

export const deleteInquiry = async (req, res, next) => {
  try {
    const inq = await InquiryModel.findById(req.params.id);
    if (!inq)
      return res.status(404).json({ success: false, message: "Not found" });
    await InquiryModel.delete(req.params.id);
    res.json({ success: true, message: "Inquiry deleted" });
  } catch (err) {
    next(err);
  }
};
