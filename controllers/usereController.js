import User from "../models/users.js";
import bcrypt, { hash } from 'bcrypt';
import JsonWebToken from "jsonwebtoken";



export function createUser(req, res){

    const hashedPassword = bcrypt.hashSync(req.body.password, 10);

    const userData = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: hashedPassword,
    
    });

    userData.save()
        .then((user) => {
            res.status(201).json({ message: 'User created successfully' });
        })
        .catch((error) => {
            res.status(400).json({ message: 'Failed to create user', error: error.message   });
        });
}

export function getAllUsers(req, res) {
    User.find()
        .then((users) => {
            res.status(200).json(users);
        })
        .catch((error) => {
            res.status(400).json({ message: 'Failed to retrieve users', error: error.message });
        }); 
}

export function userloging(req, res){
    const { email, password } = req.body;

    User.findOne(
        { email: req.body.email 

        }
    ).then((user) => {
        if( user == null){
            res.status(400).json({ message: 'Invalid email' });
        }
        else{
            const isPasswordValid = bcrypt.compareSync(password, user.password);
            if(isPasswordValid){

                const token = JsonWebToken.sign(
                    {
                        firstName : user.firstName,
                        lastName : user.lastName,
                        email : user.email,
                        role : user.role

                    },
                    "secretkey",
                )
                res.status(200).json({ message: 'Login successful', token });
            }else{
                res.status(400).json({ message: 'Invalid password' });
            }
        }
    })
    

}
