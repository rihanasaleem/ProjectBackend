const User = require("../models/userModel");

const userController = {


    create:async(req,res)=>{
          const {name,email,password,age,role} = req.body;
          try {
              const user = await User.create({
                 name,email,password,age,role
              })
                  res.status(201).json(user)
  
          } catch (error) {
              console.log(error);
              
          }
      },
    view:async(req,res)=>{
          try {
              const {id}=req.params;
  
              const user = await User.findById(id);
  
              res.status(200).json(user);
  
          } catch (error) {
              res.status(404).json({message:"User not found"});
          }
      },
      
    viewAll:async(req,res)=>{
          try {
              
              const users = await User.find();
              res.status(200).json(users);
  
          } catch (error) {
              res.status(500).json({message:"Internal Server Error"})
          }
   },  

   
  updateUser: async (req, res) => {

    const { id } = req.params;

    const updateUser = req.body;

    const update = await User.findByIdAndUpdate(
      id,
      updateUser,
      { new: true }
    );

    res.status(200).json(update);
  },

  deleteUser: async (req, res) => {

    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "User deleted successfully"
    })
  }

}

module.exports = userController;

  
        