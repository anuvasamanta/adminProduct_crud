const mongoose = require('mongoose')

const Schema = mongoose.Schema

const ProductSchema = new Schema({
    name: {
        type: String,
        require: true
    },
    size: {
        type: [String],
        require: true
    },
    color: {
        type: [String],
        require: true
    },
    price: {
        type: Number,
        require: true
    },
    category_id: {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    }
}, {
    timestamps: true
}
)

const ProductModel = mongoose.model('authproduct', ProductSchema)

module.exports = ProductModel