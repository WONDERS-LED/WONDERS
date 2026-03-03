const mongoose = require("mongoose")


const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            index: true
        },

        slug: {
            type: String,
            unique: true,
            required: true,
            lowercase: true,
            index: true
        },

        description: {
            type: String
        },

        images: [
            {
                url: {type : String,required : true},
                public_id : {type : String,required : true},
                alt: {type : String},
                order : {type : Number,required : true}
            }
        ],

        brand: {
            type: String,
            index: true
        },

        specs: {
            type: Map,
            of: String
            // Example:
            // "wattage": "20W"
            // "material": "Aluminium"
            // "ipRating": "IP66"
        },
        
        categoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            index: true,
            required: true
        },

        productLinks  : {
           type: Map,
           of: String
        },

        isActive: {
            type: Boolean,
            default: true,
            index: true
        },

        isDeleted: {
            type: Boolean,
            default: false,
            index: true
        }

    },
    { timestamps: true }
)

productSchema.index({ name: "text", brand: "text" })
productSchema.index({ categoryId: 1, isActive: 1 })

const Product = mongoose.model("Product", productSchema)
module.exports = Product
