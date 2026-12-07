import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
        email: {type: String, required: true, unique: true},
        password: {type: String, required: true}
    
});

//Before save helper

userSchema.pre('save', async function (){
        if(this.isModified('password')) {
                this.password = await bcrypt.hash(this.password, 10);
        }
});


//password checker

userSchema.methods.isCorrectPassword = async function (password) {
        return bcrypt.compare(password, this.password)
}
export default mongoose.model('User', userSchema);