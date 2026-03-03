const cloudinary = require("cloudinary").v2

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
})

const uploadBufferToCloudinary = (buffer, folderName) => {

    return new Promise((resolve,reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder : folderName,
                transformation : [
                    { quality: "auto" },
                    { fetch_format: "auto" }
                ]
            },
            (err,result)=>{
                if(err)return reject(err)
                resolve({
                    url : result.secure_url,
                    public_id : result.public_id
                })
            }
        )
        stream.end(buffer)
    })

} 


const uploadMultipleImages = async(files, folderName) => {

    const uploadPromises = files.map((file,index)=>
        uploadBufferToCloudinary(file.buffer,`products/${folderName}`)
        .then(data=>({
            url : data.url,
            public_id : data.public_id,
            alt : file.originalname,
            order:index
        }))
    )

    const uploadedImages = await Promise.all(uploadPromises)

    return uploadedImages
}

const deleteImageFromCloudinary = async (public_id) => {
    const response = await cloudinary.uploader.destroy(public_id,result=>{
        return result
    })

    return response
}

const deleteMultipleImages = async (images = []) => {

    try {

        const deletePromises = images
        .filter(img => img.public_id)
        .map(img => deleteImageFromCloudinary(img.public_id))

        await Promise.all(deletePromises)
    } catch (error) {
        console.log("Error at deletion imageupload service :- ", error)
        throw new Error(error)
    }
}

module.exports = {
    uploadMultipleImages,
    deleteMultipleImages
}