const express = require('express');
const router = express.Router();
const missions=require('../data/missions');

router.get('/',(req,res)=>{
    res.json(missions);
});

router.get('/:id',(req,res)=>{
    const id = Number(req.params.id);
    const mission=missions.find(a=>a.id===id);
    if(!missions){
        return res.status(404).json({message:"Mission not found"});
    }
    res.json(mission);
})

router.get('/',(req,res)=>{
    const status = req.query.status;
    const result = missions.filter(m=>m.status===status);
    res.json(result);
});

router.post('/',(req,res)=>{
    const newMission = {
        id:missions.length>0 ? Math.max(...missions.map(m=>m.id))+1 : 101,
        name:req.body.name,
        location:req.body.location,
        difficulty:req.body.difficulty,
        status:req.body.status,
        assignedAvengers:[]
    };
    missions.push(newMission);
    res.status(201).json(newMission);
});

router.patch('/:id/status',(req,res)=>{
    const id = Number(req.params.id);
    const mission = missions.find(m=>m.id===id);
    if(!mission){
        return res.status(404).json({
            message:"Mission not found"
        });
    }
    mission.status=req.body.status;
    res.json({
        message:"Mission status updated successfully",
        mission:mission
    });
});

const avengers = require('../data/avengers');
router.post('/:id/assign',(req, res)=>{
    const id = Number(req.params.id);
    const mission=missions.find(m=>m.id===id);
    if (!mission){
        return res.status(404).json({
            message: "Mission not found"
        });
    }
    const avengerId=Number(req.body.avengerId);
    const avenger=avengers.find(a=>a.id===avengerId);
    if(!avenger){
        return res.status(404).json({
            message: "Avenger not found"
        });
    }
    if(mission.assignedAvengers.includes(avengerId)) {
        return res.status(400).json({
            message:"Avenger already assigned to this mission"
        });
    }
    mission.assignedAvengers.push(avengerId);
    res.json({
        message: "Avenger assigned successfully",
        mission: mission
    });
});

router.delete('/:id',(req, res)=>{
    const id = Number(req.params.id);
    const index=missions.findIndex(m=>m.id===id);
    if (index===-1) {
        return res.status(404).json({
            message:"Mission not found"
        });
    }
    missions.splice(index,1);
    res.json({
        message:"Mission deleted successfully"
    });
});