import mongoose from "mongoose";

const assistantSchema = new mongoose.Schema({
    name: { type: String },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", 
        required: true
    },
    image:{
       type:String
    },
    history: [
        {
            type: String
        }
    ]
}, { timestamps: true });

export const Assistant = mongoose.model("Assistant", assistantSchema);
