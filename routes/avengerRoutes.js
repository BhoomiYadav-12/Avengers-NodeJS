const express=require('express');
const router = express.Router();
const avengers=require('../data/avengers');

router.get('/',(req,res)=>{
    res.json(avengers);
});

router.get('/active',(req,res)=>{
    const activeAvengers=avengers.filter(a=>a.status==='active');
    res.json(activeAvengers);
})


router.get('/:id',(req,res)=>{
    const id=Number(req.params.id);
    const avenger=avengers.find(a=>a.id===id);
    if(!avenger){
        return res.status(404).json({message:"Avenger not found"});
    }
    res.json(avenger);
})

router.get('/',(req,res)=>{
    const minPower=req.query.minPower;
    if(minPower!==undefined){
        const filteredAvengers = avengers.filter(a=>a.power>=Number(minPower));
        return res.json(filteredAvengers);
    }
    res.json(avengers);
})

router.post('/',(req,res)=>{
    const newAvenger={
        id:avengers.length>0 ? Math.max(...avengers.map(a=>a.id))+1 : 1,
        name:req.body.name,
        power:req.body.power,
        status:req.body.status
    };
    avengers.push(newAvenger);
    res.status(201).json(newAvenger);
});

router.put('/:id',(req,res)=>{
        const id = Number(req.params.id);
        const index=avengers.findIndex(a=>a.id===id);
        if(index===-1){
            return res.status(404).json({message:"Avenger not found"});
        }
        avengers[index]={
            id:id,
            name:req.body.name,
            power:req.body.power,
            status:req.body.status
        };
        res.json(avengers[index]);
});

router.patch('/:id',(req,res)=>{
        const id = Number(req.params.id)
        const avenger = avengers.find(a=>a.id===id);
        if(!avenger){
            return res.status(404).json({message:"Avenger not found"});
        }
        Object.assign(avenger,req.body);
        res.json(avenger);
})

router.delete('/:id',(req,res)=>{
    const id=Number(req.params.id);
    const index=avengers.findIndex(a=>a.id===id);
    if(index===-1){
return res.status(404).json({message:"Avenger not found"});
    }
    avengers.splice(index,1);
    res.json({message:"Avenger deleted successfully"});
});

module.exports=router;