module.exports = function cleanJson(schema) {
  schema.set('toJSON', {
    transform(doc, ret) {
      ret.id = String(ret._id);
      delete ret._id;
      delete ret.__v;
      return ret;
    },
  });
};