const mongoose = require('mongoose');
const connectWithDB = () => {
    mongoose.set('strictQuery', false);
    mongoose.connect(ProcessingInstruction.env.DB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
        .then(console.log('DB connected successfully'))
        .catch((err) => {
            console.log('DB is failed');
            console.log(err);
            ProcessingInstruction.exit(1)
        });
};
module.export = connectWithDB;