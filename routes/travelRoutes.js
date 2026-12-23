const express=require('express');
const router=express.Router();
 router.use(express.json());
 router.use(express.urlencoded({extended:true}));
// ---------- In-memory "database" ----------
const posts = [
  {
    "id": 1,
    "title": "Backwaters of Kerala: A Houseboat Diary",
    "content": "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    "author": "Anita",
    "destination": "Kerala, India",
    "tags": ["backwaters", "houseboat", "india"],
  
  },
  {
    "id": 2,
    "title": "Three Days in Kyoto",
    "content": "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    "author": "Ravi",
    "destination": "Kyoto, Japan",
    "tags": ["japan", "temples", "citytrip"],
    
  },
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

router.get("/api/travel", (req, res) => {
 //Write code here
 res.send(posts);
});

//   GET /api/posts?tag=japan&author=ravi
router.get("/api/travel", (req, res) => {
const {tags,author}=req.query;
    const result=posts.filter((item)=>{
    if(item.tags==tags && item.author==author){
        return item;
    }
})
    if(result.length>0){
        res.status(200).send(result);
        }
    else{
        res.status(404).send('not found');

    }
});

router.get("/api/travel", (req, res) => {
 //Write code here
 res.send(posts);
});

// GET one post
router.get("/api/travel/:id", (req, res) => {
 //Write code here
    const ind=req.params.id;
    const result=posts.find((item)=>item.id==ind);
    res.send(result);

});

// POST create a post
router.post("/api/travel", (req, res) => {
 //Write code here
  const addedData=req.body;
    console.log(addedData);
    posts.push(addedData);
    res.send("data added succesfully");

});

// PUT update a post
router.put("/api/travel/:id", (req, res) => {
 //Write code here
  const ind=req.params.id;
    const dataUpdate=req.body;
    const index=posts.findIndex((item)=>item.id==ind);
    if(index!==-1){
        posts.splice(index,1,dataUpdate);
        res.send(data);}
        else{
            res.send('No Updation!!');
    }
});

// DELETE a post
router.delete("/api/travel/:id", (req, res) => {
//Write code here
const ind=req.params.id;
    const index=posts.findIndex((item)=>item.id==ind);
     if(index!==-1){
        posts.splice(index,1);
        res.send(data);}
        else{
            res.send('No delete!!');
    }
});

module.exports=router;