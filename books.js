const mongoose = require('mongoose');

//mongoose.connect('mongodb://127.0.0.1:27017/test');//try to connect with database//let url="https://localhost:8080/users"

// getting-started.js
//const mongoose = require('mongoose');

main()    //return promise
.then(()=>{
    console.log("connection sucessfull");
})
.catch((err) => console.log(err));

async function main(){
   await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

}

const bookSchema=new mongoose.Schema({ 
    title:{             //we write it like that when we write constraints
        type:String,
        required:true,   //cannot be null
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:[1,"please enter a valid price"],
    },
    discount:{
        type:Number,
        default:0,
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"],
        
    },
    genre:[String],
});

const book= mongoose.model(book,bookSchema);

let book1=new book({
    title:"Marvel",
    price:"200", //parsing occur bcz price is in string
    category:"fiction", 
    genre:["comics","superhero"]
});
book1.save()
.then((res)=>{
    console.log(res);
})
.catch(err=>{
    console.log(err);
});
