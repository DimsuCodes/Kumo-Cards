import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema(
        // ---- Box 1: FIELDS ----      
        {
                email: { type: String, required: true, unique: true },
                password: { type: String, required: true },
        },
        // --- Box 2: SETTINGS----
        {
                // never send the password back, not even the scrambled one
                toJSON: {
                        transform: (doc, ret) => {
                                delete ret.password;
                                return ret;
                        },
                },
        }
);

//Before save helper

userSchema.pre('save', async function () {
        if (this.isModified('password')) {
                this.password = await bcrypt.hash(this.password, 10);
        }
});


//password checker

userSchema.methods.isCorrectPassword = async function (password) {
        return bcrypt.compare(password, this.password)
}
export default mongoose.model('User', userSchema);