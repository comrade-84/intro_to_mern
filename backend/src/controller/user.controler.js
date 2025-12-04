import { User } from "../models/users.model.js";


const registerUser = async (req, res) =>{
    try {
        const {username,email,password} = req.body;
        if(!username || !email || !password){
            return res.status(400).json({
                message: "all fields are required",
            })
        }
        const userExisting = await User.findOne({
            email: email.toLowerCase() 
        })
        if (userExisting){
            return res.status(400).json({
                message: "user already exist"
            })
        }

        const user = await User.create({
            username,
            email:email.toLowerCase(),
            password,
            loggedIn : false
        })

        res.status(201).json({
            message: "user created successfully",
            user: user
        })

    } catch (error) {
        console.log("Register error:", error);
        res.status(500).json({
            message: "internal server err", error: error instanceof Error ? error.message : String(error)
        })
    }
}

const loginUser = async (req,res) => {
    try {

        //check if user  exist
         const {email, password} = req.body ;
    const user = await User.findOne({
        email: email.toLowerCase()
    })

    if(!user){
        return res.status(400).json({
            message: "user not found" 
        })
    }

    //compare password

    const isMatch = user.comparePassword(password);
    if(!isMatch){
        return res.status(400).json({
            message: "invalid credentials"
        })
    }


    return res.status(200).json({
        message: "user logged in successfully",
        user: user 
    })
     
    } catch (error) {
        return res.status(500).json({
            message: "500 internal server err", 
            error : error 
        })
    }
   
}

export {registerUser, loginUser} ;