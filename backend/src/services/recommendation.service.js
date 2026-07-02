import PropertyModel from '../models/property.model.js';

// Finds similar properties: same city + type, price ±20%, limit 5
export const RecommendationService = {
  getSimilar: ({ id, city, property_type, price }) =>
    PropertyModel.getSimilar(id, city, property_type, null, parseFloat(price)),
};
