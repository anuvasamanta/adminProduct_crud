
const comparePassword = require("../helper/ComparePassword");
const hashedPassword = require("../helper/HashedPassword");
const User = require('../model/userModel')
const jwt = require('jsonwebtoken')
const Product=require('../model/productModel')

class AuthEjsController {

    async checkAuth(req, res, next) {
        if (req.user) {
            next()
        } else {
            return res.redirect('/signin')
        }
    }

    
    async signup(req, res) {
        return res.render('register', {
            title: "User Registration",
            error: req.flash('error')
        });
    }

    // signup create
    async signupCreate(req, res) {
        try {
            const { name, email, phone, password } = req.body;

            // Validate input
            if (!name || !email || !phone || !password) {
                req.flash('error', 'All fields are required');
                return res.redirect('/signup');
            }

            // Check if user already exists
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                req.flash('error', 'User already exists');
                return res.redirect('/signup');
            }
            const hashedPass = await hashedPassword(password)
            // Create new user
            const newUser = new User({
                name,
                email,
                phone,
                password: hashedPass // Note: Password should be hashed in a real application
            });

            const data = await newUser.save();
            // console.log('User data:', data);

            if (data && data._id) {
                req.flash('success', 'Registration successful. Please log in.');
                res.redirect('/signin');
            } else {
                req.flash('error', 'User registration failed');
                res.redirect('/signup');
            }

        } catch (err) {
            // console.error(err)
            req.flash('error', 'User registration failed');
            res.redirect('/signup');
        }
    }

    async signin(req, res) {
        res.render('login', {
            title: "User Login",
            success: req.flash('success'),
            error: req.flash('error')
        });
    }
    
    // signin create
   async signinCreate(req, res) {
    try {
        const { email, password } = req.body;

       
        if (!email || !password) {
            return res.redirect('/signin');
        }

        
        const user = await User.findOne({ email });

        // User not found 
        if (!user || !(await comparePassword(password, user.password))) {
            return res.redirect('/signin');
        }

        //  JWT secret 
        let jwtSecret;
        let cookieName;
        if (user.role === 'admin') {
            jwtSecret =  process.env.JWT_SECRET_ADMIN || "hellowelcomeAdmin123456";
            cookieName = 'adminToken';
        } else if(user.role === 'user') {
            jwtSecret =  process.env.JWT_SECRET || "hellowelcometowebskittersacademy123456";
            cookieName = 'userToken';
        }else{
            console.log("user not found");
            
        }

        // Check if the secret exists
        if (!jwtSecret) {
            console.error('JWT secret not found for user role:', user.role);
            return res.status(500).redirect('/signin'); // Internal server error
        }

        // Create the token 
        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
            },
            jwtSecret,
            { expiresIn: '60m' }
        );

        res.cookie(cookieName, token, { httpOnly: true, secure: true }); 
        res.redirect('/');
        
    } catch (err) {
        console.error('Login error:', err);
        res.redirect('/signin');
    }
}

    // user logout
    async logout(req, res) {
        res.clearCookie('userToken');
        res.redirect('/');
    }

    async userdashboard(req, res) {
        res.render('userDashboard', {
            title: "User Dashboard",
            user: req.user
        });
    }


}



module.exports = new AuthEjsController();