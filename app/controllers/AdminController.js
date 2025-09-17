
class AdminController {

   
    async checkAuthAdmin(req, res, next) {
        try {
            if (req.admin) {
                next()
            } else {
                res.redirect('/admin/login')
            }

        } catch (error) {
            console.log(error);

        }

    }


    // admin Dashboard
    async adminDashboard(req, res) {
        console.log(req.admin);
        
        res.render('adminDashboard', {
            title: "Admin Dashboard",
            admin: req.admin
        });
    }




    // logout admin
   async adminlogout(req, res) {
        try {
            res.clearCookie('adminToken')
            res.redirect('/')

        } catch (error) {
            console.log(error);

        }
    }
}

module.exports = new AdminController();