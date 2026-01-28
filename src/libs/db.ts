import { connect } from 'mongoose';

export const connectToDatabase = async () => {

    try {
        await connect("mongodb+srv://pl96_db_user:e4Mx7GWf76pjcpRP@cluster0.48esfvz.mongodb.net/?appName=Cluster0");
    }
    catch (e) {
        console.error(e);
        return;
    }

    console.log(`Successfully connected to database`);
}