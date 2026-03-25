const userRoutes = require('./users');
const contratRoutes = require('./contrats');
const sinistreRoutes = require('./sinistres');
const dossierRoutes = require('./dossiers');
const documentRoutes = require('./documents');
const actionLogRoutes = require('./actionlogs');
const notificationRoutes = require('./notifications');
const authRoutes = require('./auth');

function initRoutes(app) {
    // déclaration des routes par métiers.
    app.use('/user', userRoutes)
    app.use('/contrat', contratRoutes)
    app.use('/sinistre', sinistreRoutes)
    app.use('/dossier', dossierRoutes)
    app.use('/document', documentRoutes)
    app.use('/action-log', actionLogRoutes)
    app.use('/notification', notificationRoutes)
    app.use('/auth', authRoutes)

    app.get('/', (req, res, next) => {
        //middleware
        console.log('middleware 1 homepage')
        next()
    }, (req, res, next) => {
        //controller
        console.log('Controller homepage')
        res.status(200).json({
            message: "Bienvenu sur la route d'accueil"
        })
    })
}

module.exports = initRoutes