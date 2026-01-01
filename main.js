const fs = require("node:fs")
const path = require("node:path")
const usersFile = path.resolve("./users.json")
const express = require("express")
const app = express()
const port = 3002
app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
//Q1
app.use(express.json());
app.post("/users",(req,res,next)=>{
    const {name, age, email} = req.body
    fs.readFile(usersFile, {encoding:"utf-8"},(error,dataFile)=>{
        if(error){
            return res.status(500).json({message:"error"})
        }
        const users = JSON.parse(dataFile)
        const userExist = users.find( user =>user.email == email)
        if (userExist){
            return res.status(404).json({message:"user exists"})
        }
        const newUser = {name,age,email}
        users.push(newUser)
        fs.writeFile(usersFile,JSON.stringify(users), (error)=>{
            if(error){
                return res.status(500).json({message:"error"})
            }
            res.status(201).json({message:"user created"})
        })
    })
})



//Q2
app.patch("/users/:id", (req,res,next)=>{
    const id = req.params.id
    const {name, age, email} = req.body
    fs.readFile(usersFile,{encoding:"utf-8"},(error,dataFile)=>{
        if (error){
            return res.status(500).json({message:"error"})
        }
        const users = JSON.parse(dataFile)
        const user = users.find(user => user.id == id)
        if(!user){
            return res.status(404).json({message:"user doesn't exist"})
        }
        const userExist = users.find(user => user.email == email)
        if(userExist){
            return res.status(404).json({message:"user exisrs"})
        }
        if(name) user.name = name
        if(age) user.age = age 
        if (email) user.email = email
        fs.writeFile(usersFile,JSON.stringify(users), error =>{
            if (error){
                return res.status(500).json({message:"error"})
            }
            res.json({message:"updated"})
        })
    })
})
//Q3
app.delete(" /user{/:id1}",(req,res,next)=>{
    const id = req.params.id || req.body.id
    fs.readFile(usersFile,{encoding:"utf-8"},(error,dataFile)=>{
        if(error){
            return res.status(500).json({message:"error"})
        }
        let users = JSON.parse(dataFile)
        const user = users.find(user => user.id == id)
        if(!user){
            return res.status(404).json({message:"not found"})
        }
        users = users.filter(user => user.id !=id)
        fs.writeFile(usersFile, JSON.stringify(users), (error)=>{
            if(error){
                return res.status(500).json({message:"error"})
            }
            res.json({message:"deleted"})
        })
    })
})
//q4
app.get("/users/getByName",(req,res,next)=>{
    const name = req.query.name
    fs.readFile(usersFile,{encoding:"utf-8"}, (error, dataFile)=>{
        if(error){
            return res.status(500).json({message:"error"})
        }
        const users = JSON.parse(dataFile)
        const user = users.find(user => user.name == name)
        if(!user){return res.status(404).json({message:"not found"})}
        res.json(user) 
    })
})

//q5
app.get("/users",(res,req,next)=>{
    fs.readFile(usersFile,{encoding:"utf-8"},(error,dataFile)=>{
        if(error){
            return res.status(500).json({message:"error"})
        }
        const users = JSON.parse(dataFile)
        res.json(users)
    })
})

//q6
app.get("/user/filter",(res,req,next)=>{
    const minAge = Number(req.query.minAge)
    fs.readFile(usersFile,{encoding:"utf-8"},(error,dataFile)=>{
        if(error){
            return res.status(500).json({message:"error"})
        }
        const users = JSON.parse(dataFile)
        const usersFilter = user.filter(user => user.age >= minAge)
        res.json(usersFilter)
    })
})

//q7
app.get("/users",(req,rea,next)=>{
    const id = req.params.id
    fs.readFile(usersFile,{encoding:"utf-8"},(error,dataFile)=>{
        if(error){
            return res.status(500).json({message:"error"})
        }
        const users = json.parse(dataFile)
        const user = users.find(user => users.id == id)
        if(!user){
            return res.status(404).json({message:"not found"})
        }
        return res.json(user)
    })
})