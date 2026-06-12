import mongoose from 'mongoose';


const HistorySchema = new mongoose.Schema({
    prompt:String,
    response:String,
    userId:String,
},{
    timestamps:true,
}
);

export default mongoose.models.History || mongoose.model('History',HistorySchema);