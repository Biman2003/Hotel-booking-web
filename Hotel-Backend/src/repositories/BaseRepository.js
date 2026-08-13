export default class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data) {
    return await this.model.create(data);
  }

  async findById(id, populateOptions = '') {
    let query = this.model.findById(id);
    if (populateOptions) query = query.populate(populateOptions);
    return await query;
  }

  async findOne(filter, populateOptions = '') {
    let query = this.model.findOne(filter);
    if (populateOptions) query = query.populate(populateOptions);
    return await query;
  }

  async find(filter = {}, options = {}) {
    const { sort, select, populate, page = 1, limit = 10 } = options;
    let query = this.model.find(filter);

    if (sort) query = query.sort(sort);
    if (select) query = query.select(select);
    if (populate) query = query.populate(populate);

    const skip = (page - 1) * limit;
    query = query.skip(skip).limit(limit);

    return await query;
  }

  async count(filter = {}) {
    return await this.model.countDocuments(filter);
  }

  async updateById(id, data, options = { new: true, runValidators: true }) {
    return await this.model.findByIdAndUpdate(id, data, options);
  }

  async deleteById(id) {
    return await this.model.findByIdAndDelete(id);
  }

  // Soft delete wrapper assuming model has a deletedAt or isActive field
  async softDelete(id) {
    return await this.model.findByIdAndUpdate(id, { isActive: false, deletedAt: new Date() }, { new: true });
  }
}
