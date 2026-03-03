const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            index: true
        },

        slug: {
            type: String,
            required: true,
            lowercase: true,
            trim : true
        },

        description: {
            type: String
        },

        image: {
            type: String
        },

        parentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            default: null,
            index: true,
            validate: {
                validator: function (value) {
                    // Allow root categories
                    if (!value) return true;

                    // Prevent category from being its own parent
                    return !this._id || !this._id.equals(value);
                },
                message: "Category cannot be its own parent"
            }
        },

        level: {
            type: Number,
            default: 0
        },

        hasChildren : {
            type : Boolean,
            default : false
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
    {
        timestamps: true
    }
)

categorySchema.index({ parentId: 1, isActive: 1 })

categorySchema.index(
    { slug: 1},
);

const Category = mongoose.model("Category", categorySchema)
module.exports = Category