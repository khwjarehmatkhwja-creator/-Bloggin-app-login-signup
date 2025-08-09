const { createHmac,randomBytes } = require('node:crypto');
const {Schema,model} = require('mongoose');

const userSchema = new Schema({
     fullname: {
          type: String,
          required: true,
     },
     lastname: {
          type: String,
     },
     email: {
          type: String,
          required: true,
          unique: true,
     },
     salt:{
           type: String,
        
     },
     password: {
          type: String,
          required: true,
     },
     profileImgUrl:{
         type: String,
         default:'/images/default.jgp',
     },
     role:{
          type: String,
          enum: ['admin', 'user'],
          default: 'user',
     }
},{timeseries: true});

userSchema.pre('save', function (next){
     const user = this;

     if(!user.isModified('password')) return ;

     const salt =  randomBytes(16).toString(); // You can use randomBytes to generate a more secure salt
     const hashpassword = createHmac('sha256', salt).update(user.password).digest('hex');
     this.salt = salt;
     this.password = hashpassword; 
     next();

})

// const { createHmac } = require('crypto');

userSchema.static('matchPassword', async function (email, password) {
    const user =   await   this.findOne({ email });
    if (!user) throw new error  ('User not found');
    console.log(user)

    const salt = user.salt;
    const hashpassword = user.password;
     
    const userProvidedHash = createHmac('sha256', salt)
        .update(password)
        .digest('hex');

        if (userProvidedHash !== hashpassword) {
            throw new Error('Invalid password');
        }
        
    return  user;
});



const User = model('User', userSchema);

module.exports = User;



