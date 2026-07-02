import PropertyService from "../services/property.service.js";
import {RecommendationService} from "../services/recommendation.service.js";
import PropertyModel from "../models/property.model.js";
export const getProperties = async (req, res, next) => {
  try {
    res.json({ success: true, ...(await PropertyService.search(req.query)) });
  } catch (err) {
    next(err);
  }
};

export const getMyProperties = async (req, res, next) => {
  try {
    res.json({
      success: true,
      data: await PropertyService.getByOwner(req.user.id),
    });
  } catch (err) {
    next(err);
  }
};

export const getPropertyById = async (req, res, next) => {
  try {
    const property = await PropertyService.getById(req.params.id);
    if (!property)
      return res
        .status(404)
        .json({ success: false, message: "Property not found" });
    const similar = await RecommendationService.getSimilar(property);
    res.json({ success: true, data: { ...property, similar } });
  } catch (err) {
    next(err);
  }
};

export const getSimilarProperties = async (req, res, next) => {
  try {
    const prop = await PropertyService.getById(req.params.id);
    if (!prop)
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({
      success: true,
      data: await RecommendationService.getSimilar(prop),
    });
  } catch (err) {
    next(err);
  }
};

export const createProperty = async (req, res, next) => {
  try {
    const data = await PropertyService.create(
      { ...req.body, owner_id: req.user.id },
      req.files,
    );
    res.status(201).json({ success: true, message: "Property created", data });
  } catch (err) {
    next(err);
  }
};

export const updateProperty = async (req, res, next) => {
  try {
    const existing = await PropertyModel.getById(req.params.id);
    if (!existing)
      return res.status(404).json({ success: false, message: "Not found" });
    if (existing.owner_id !== req.user.id && req.user.role !== "admin")
      return res.status(403).json({ success: false, message: "Forbidden" });
    const data = await PropertyService.update(
      req.params.id,
      req.body,
      req.files,
    );
    res.json({ success: true, message: "Property updated", data });
  } catch (err) {
    next(err);
  }
};

export const deleteProperty = async (req, res, next) => {
  try {
    const existing = await PropertyModel.getById(req.params.id);
    if (!existing)
      return res.status(404).json({ success: false, message: "Not found" });
    if (existing.owner_id !== req.user.id && req.user.role !== "admin")
      return res.status(403).json({ success: false, message: "Forbidden" });
    await PropertyService.delete(req.params.id);
    res.json({ success: true, message: "Property deleted" });
  } catch (err) {
    next(err);
  }
};
