import PropertyModel from '../models/property.model.js';

const PropertyService = {
  search:     (filters) => PropertyModel.getAll(filters),
  getById:    (id)      => PropertyModel.getById(id),
  getByOwner: (oid)     => PropertyModel.getByOwner(oid),
  delete:     (id)      => PropertyModel.delete(id),

  create: async (data, files) => {
    const property = await PropertyModel.create(data);
    if (files?.length) await PropertyModel.addImages(property.id, files.map(f => `/uploads/properties/${f.filename}`));
    return property;
  },

  update: async (id, data, files) => {
    const property = await PropertyModel.update(id, data);
    if (files?.length) await PropertyModel.addImages(id, files.map(f => `/uploads/properties/${f.filename}`));
    return property;
  },
};

export default PropertyService;
