import config from "../conf/conf.js";
import { Client, ID, Databases, Storage, Query } from "appwrite";
export class Service {
    client = new Client();
    database;
    bucket;

    constructor() {
        this.client
            .setEndpoint(config.appwriteurl)
            .setProject(config.appwriteProjectID);
            this.database=new Databases(this.client);
            this.bucket= new Storage(this.client)
    }
    async createPost({title,slug,content, featuredImage,status,userId}){
        try {
            return await this.database.createDocument(
                config.appwriteDatabaseID,
                config.appwriteCollectionID,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }

            )
        } catch (error) {
            throw error
        }
    }

}


const service = new Service()
export default service
