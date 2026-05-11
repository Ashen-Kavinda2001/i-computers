import express from 'express';
import mongoose from 'mongoose';
import userRouter from './router/userRouter.js';
import productRouter from './router/productRouter.js';
import jwt from 'jsonwebtoken';

const app = express();


app.use(express.json());

// Authorization Middleware
app.use(
    (req, res, next) => {
        const header = req.header("Authorization");

        // If no Authorization header, set user as undefined and continue
        if (header == null) {
            req.user = undefined;
            return next();
        }

        // If header exists, extract and decode token
        const token = header.replace("Bearer ", "");

        jwt.verify(token, "secretkey",
            (err, decoded) => {
                if (err) {
                    req.user = undefined;
                } else {
                    req.user = decoded;
                }
                next();
            }
        );
    }
);


app.use('/users', userRouter);
app.use('/products', productRouter);


const mongoURL ="mongodb+srv://admin:1234@cluster0.gnzhsjm.mongodb.net/?appName=Cluster0"
mongoose.connect(mongoURL)
.then(()=>{
    console.log('Connected to MongoDB')
})
.catch(()=>{
    console.log('Failed to connect to MongoDB')
}); 


app.listen(3000,
    () => {
        console.log('Server started on port 3000');
    }
);