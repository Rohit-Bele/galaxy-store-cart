const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: true,
            validate: {
                validator: function(v) {
                    return /^https?:\/\/.+\..+/.test(v);
                },
                message: 'Image URL must be a valid URL'
            }
        },
        name: {
            type: String,
            required: true,
            trim: true,
            minlength: [2, 'Name must be at least 2 characters long'],
            maxlength: [100, 'Name cannot exceed 100 characters']
        },
        price: {
            type: Number,
            required: true,
            min: [0, 'Price cannot be negative'],
            validate: {
                validator: function(v) {
                    return v.toString().match(/^\d+(\.\d{1,2})?$/);
                },
                message: 'Price must have at most 2 decimal places'
            }
        },
        description: {
            type: String,
            required: true,
            trim: true,
            minlength: [10, 'Description must be at least 10 characters long'],
            maxlength: [1000, 'Description cannot exceed 1000 characters']
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Product', productSchema);