const mongoose = require('mongoose');

//mongoose.connect('mongodb://127.0.0.1:27017/test');//try to connect with database//let url="https://localhost:8080/users"

// getting-started.js
//const mongoose = require('mongoose');

main()
.then(()=>{
    console.log("connection sucessfull");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});
const user=mongoose.model("user",userSchema);