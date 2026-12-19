const mongoose = require('mongoose');

//mongoose.connect('mongodb://127.0.0.1:27017/test');//try to connect with database//let url="https://localhost:8080/users"

// getting-started.js
//const mongoose = require('mongoose');

main()    //return promise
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
const user=mongoose.model("user",userSchema); //create model which is a class and user is a collection name ..so modelname is same as collection name

  user.findByIdAndDelete("6b267169fe862afa59191663").then((res)=> { //delete and return what is deleted

    console.log(res);
  });





    // user.findOneAndUpdate({name:"Bruce"},{age:35},{new:true}) //new :true is wriiten that it return modified value
    // .then((res)=>{              
    //     console.log(res);
    // })
    // .catch((err)=>{
    //     console.log(err);
    // });





// user.find({ age:{$gt:47}})  //not return promise ,return object query
// .then((res)=> {          
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
//     });

// user.insertMany ([
//     {nuame:"Tony",email:"tony@gmail.com",age:50},
//     {name:"Peter",email:"tony@gmail.com",age:30},
//     {name:"Bruce",email:"tony@gmail.com",age:47},
// ]).then((res)=>{
//     console.log(res);
// });
// 
    
// const user2=new user({  //object
//     name:"anushka",      //created in memory but have to loadon node js
//     email:"anushka@yahoo.in",
//     age:20,
// });
// user2.save()
// .then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// });